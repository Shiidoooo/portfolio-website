"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";

// Anime look: flat cel-shaded bands (toon material with a 3-step gradient map) plus a dark
// "inverted hull" outline on every solid, and four-point star sparkles that twinkle.

const SCENE_RADIUS = 2.0; // how far the outermost satellite reaches, used to fit narrow tiles
const SPIN_SPEED = 0.35;
const POWER_SPIN_SPEED = 1.6;
const POWER_DAMPING = 4;
const TILT_DAMPING = 3;
const OUTLINE_SCALE = 1.08;
const RINGS = [
  { radius: 1.55, tilt: 0.45, colorKey: "teal" },
  { radius: 1.9, tilt: -0.6, colorKey: "paper" },
] as const;
const MAGIC_CIRCLE_TICKS = 12;
const SPARKLE_COUNT = 46;
const SPARKLE_SEED = 20261204;

type AgentCoreCanvasProps = {
  isActive: boolean;
  isReducedMotion: boolean;
  isPoweredRef: RefObject<boolean>;
};

type Satellite = {
  geometry: THREE.BufferGeometry;
  colorKey: "accent" | "teal" | "paper" | "claude";
  orbitRadius: number;
  orbitSpeed: number;
  orbitTilt: number;
  phase: number;
};

// Read from the canvas itself, not <html>, so it picks up the tile's forced dark theme.
function readCssColor(element: Element, variableName: string) {
  return new THREE.Color(getComputedStyle(element).getPropertyValue(variableName).trim());
}

// mulberry32: tiny deterministic PRNG, so the sparkles sit in the same places on every load.
function createSeededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createToonGradient() {
  const tones = new Uint8Array([70, 150, 255]);
  const texture = new THREE.DataTexture(tones, tones.length, 1, THREE.RedFormat);
  texture.minFilter = THREE.NearestFilter;
  texture.magFilter = THREE.NearestFilter;
  texture.needsUpdate = true;
  return texture;
}

function ToonSolid({
  geometry,
  color,
  gradientMap,
  outlineColor,
}: {
  geometry: THREE.BufferGeometry;
  color: THREE.Color;
  gradientMap: THREE.Texture;
  outlineColor: THREE.Color;
}) {
  return (
    <group>
      <mesh geometry={geometry}>
        <meshToonMaterial color={color} gradientMap={gradientMap} />
      </mesh>
      <mesh geometry={geometry} scale={OUTLINE_SCALE}>
        <meshBasicMaterial color={outlineColor} side={THREE.BackSide} />
      </mesh>
    </group>
  );
}

const sparkleVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPower;
  uniform float uPixelRatio;
  attribute float aSeed;
  varying float vSeed;
  varying float vTwinkle;
  void main() {
    vSeed = aSeed;
    vTwinkle = pow(0.5 + 0.5 * sin(uTime * (1.5 + aSeed * 2.5) + aSeed * 40.0), 3.0);
    vec4 mvPosition = modelViewMatrix * vec4(position * (1.0 + uPower * 0.25), 1.0);
    gl_PointSize = (14.0 + aSeed * 22.0) * (0.35 + vTwinkle * 0.65 + uPower * 0.3) * uPixelRatio * (6.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

// A four-point anime star: two thin crossed diamonds and a soft core.
const sparkleFragmentShader = /* glsl */ `
  uniform vec3 uAccent;
  uniform vec3 uPaper;
  varying float vSeed;
  varying float vTwinkle;
  void main() {
    vec2 p = abs(gl_PointCoord - 0.5) * 2.0;
    float star = max(1.0 - (p.x * 7.0 + p.y), 1.0 - (p.y * 7.0 + p.x));
    float core = 1.0 - smoothstep(0.0, 0.22, length(p));
    float alpha = clamp(max(star, core), 0.0, 1.0) * (0.25 + vTwinkle * 0.75);
    if (alpha < 0.02) discard;
    gl_FragColor = vec4(mix(uPaper, uAccent, step(0.6, vSeed)), alpha);
  }
`;

function Sparkles({ isPoweredRef, colors }: { isPoweredRef: RefObject<boolean>; colors: Record<string, THREE.Color> }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { gl } = useThree();

  const { positions, seeds } = useMemo(() => {
    const random = createSeededRandom(SPARKLE_SEED);
    const positionValues = new Float32Array(SPARKLE_COUNT * 3);
    const seedValues = new Float32Array(SPARKLE_COUNT);
    for (let index = 0; index < SPARKLE_COUNT; index++) {
      const angle = random() * Math.PI * 2;
      const radius = 1.4 + random() * 1.4;
      positionValues[index * 3] = Math.cos(angle) * radius * 0.75;
      positionValues[index * 3 + 1] = (random() - 0.5) * 5.2;
      positionValues[index * 3 + 2] = Math.sin(angle) * radius - 0.5;
      seedValues[index] = random();
    }
    return { positions: positionValues, seeds: seedValues };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPower: { value: 0 },
      uPixelRatio: { value: gl.getPixelRatio() },
      uAccent: { value: colors.accent },
      uPaper: { value: colors.paper },
    }),
    [gl, colors],
  );

  useFrame((_, delta) => {
    const material = materialRef.current;
    if (!material) return;
    material.uniforms.uTime.value += delta;
    material.uniforms.uPower.value = THREE.MathUtils.damp(
      material.uniforms.uPower.value,
      isPoweredRef.current ? 1 : 0,
      POWER_DAMPING,
      delta,
    );
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={sparkleVertexShader}
        fragmentShader={sparkleFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function AgentCore({ isReducedMotion, isPoweredRef }: Omit<AgentCoreCanvasProps, "isActive">) {
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Group>(null);
  const satelliteRefs = useRef<(THREE.Group | null)[]>([]);
  const ringRefs = useRef<(THREE.Mesh | null)[]>([]);
  const magicCircleRef = useRef<THREE.Group>(null);
  const powerRef = useRef(0);
  const angleRef = useRef(0);
  const { gl, viewport } = useThree();

  const gradientMap = useMemo(() => createToonGradient(), []);
  const colors = useMemo(
    () => ({
      accent: readCssColor(gl.domElement, "--color-accent"),
      teal: readCssColor(gl.domElement, "--color-teal"),
      paper: readCssColor(gl.domElement, "--color-paper"),
      ink: readCssColor(gl.domElement, "--color-ink"),
      claude: new THREE.Color("#d97757"),
    }),
    [gl],
  );

  const coreGeometry = useMemo(() => new THREE.IcosahedronGeometry(0.85, 0), []);
  const ringGeometries = useMemo(() => RINGS.map((ring) => new THREE.TorusGeometry(ring.radius, 0.028, 8, 96)), []);
  const satellites = useMemo<Satellite[]>(
    () => [
      { geometry: new THREE.BoxGeometry(0.32, 0.32, 0.32), colorKey: "teal", orbitRadius: 1.55, orbitSpeed: 0.9, orbitTilt: 0.45, phase: 0 },
      { geometry: new THREE.OctahedronGeometry(0.22, 0), colorKey: "claude", orbitRadius: 1.55, orbitSpeed: 0.9, orbitTilt: 0.45, phase: Math.PI },
      { geometry: new THREE.TetrahedronGeometry(0.24, 0), colorKey: "paper", orbitRadius: 1.9, orbitSpeed: -0.6, orbitTilt: -0.6, phase: Math.PI / 2 },
      { geometry: new THREE.TorusGeometry(0.15, 0.06, 8, 20), colorKey: "accent", orbitRadius: 1.9, orbitSpeed: -0.6, orbitTilt: -0.6, phase: (Math.PI * 3) / 2 },
    ],
    [],
  );

  // Keep the whole scene inside narrow, tall tiles.
  const fitScale = Math.min(1, viewport.width / (SCENE_RADIUS * 2));

  useFrame((state, delta) => {
    const root = rootRef.current;
    const core = coreRef.current;
    if (!root || !core) return;
    if (isReducedMotion) return;

    powerRef.current = THREE.MathUtils.damp(powerRef.current, isPoweredRef.current ? 1 : 0, POWER_DAMPING, delta);
    const power = powerRef.current;
    const time = state.clock.elapsedTime;
    angleRef.current += delta * (1 + power * 1.8);

    core.rotation.y += delta * THREE.MathUtils.lerp(SPIN_SPEED, POWER_SPIN_SPEED, power);
    core.rotation.x = Math.sin(time * 0.6) * 0.25;
    core.position.y = Math.sin(time * 1.2) * 0.08;
    core.scale.setScalar(1 + power * 0.12 + Math.sin(time * 3) * 0.015);

    satellites.forEach((satellite, index) => {
      const group = satelliteRefs.current[index];
      if (!group) return;
      const angle = angleRef.current * satellite.orbitSpeed + satellite.phase;
      const radius = satellite.orbitRadius * (1 + power * 0.08);
      // Orbit in a tilted plane that matches its ring.
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      group.position.set(x, z * Math.sin(satellite.orbitTilt), z * Math.cos(satellite.orbitTilt));
      group.rotation.x += delta * 1.2;
      group.rotation.y += delta * 1.6;
    });

    ringRefs.current.forEach((ring) => ring?.scale.setScalar(1 + power * 0.08));
    if (magicCircleRef.current) magicCircleRef.current.rotation.z += delta * (0.3 + power * 1.2);

    root.rotation.x = THREE.MathUtils.damp(root.rotation.x, -state.pointer.y * 0.3, TILT_DAMPING, delta);
    root.rotation.y = THREE.MathUtils.damp(root.rotation.y, state.pointer.x * 0.4, TILT_DAMPING, delta);
  });

  return (
    <group ref={rootRef} scale={fitScale}>
      <group ref={coreRef}>
        <ToonSolid geometry={coreGeometry} color={colors.accent} gradientMap={gradientMap} outlineColor={colors.ink} />
      </group>

      {RINGS.map((ring, index) => (
        <mesh
          key={ring.radius}
          ref={(mesh) => {
            ringRefs.current[index] = mesh;
          }}
          geometry={ringGeometries[index]}
          rotation={[Math.PI / 2 - ring.tilt, 0, 0]}
        >
          <meshBasicMaterial color={colors[ring.colorKey]} transparent opacity={0.45} />
        </mesh>
      ))}

      {/* Anime "magic circle" turning under the core. */}
      <group position={[0, -2.05, 0]} rotation={[-Math.PI / 2 + 0.35, 0, 0]}>
        <group ref={magicCircleRef}>
          {[1.15, 0.85].map((radius) => (
            <mesh key={radius}>
              <ringGeometry args={[radius - 0.025, radius, 64]} />
              <meshBasicMaterial color={colors.accent} transparent opacity={0.55} side={THREE.DoubleSide} />
            </mesh>
          ))}
          {Array.from({ length: MAGIC_CIRCLE_TICKS }, (_, index) => {
            const angle = (index / MAGIC_CIRCLE_TICKS) * Math.PI * 2;
            return (
              <mesh key={index} position={[Math.cos(angle) * 1.0, Math.sin(angle) * 1.0, 0]} rotation={[0, 0, angle]}>
                <planeGeometry args={[index % 3 === 0 ? 0.22 : 0.1, 0.035]} />
                <meshBasicMaterial color={colors.teal} transparent opacity={0.7} side={THREE.DoubleSide} />
              </mesh>
            );
          })}
        </group>
      </group>

      {satellites.map((satellite, index) => (
        <group
          key={index}
          ref={(group) => {
            satelliteRefs.current[index] = group;
          }}
        >
          <ToonSolid
            geometry={satellite.geometry}
            color={colors[satellite.colorKey]}
            gradientMap={gradientMap}
            outlineColor={colors.ink}
          />
        </group>
      ))}

      <Sparkles isPoweredRef={isPoweredRef} colors={colors} />
    </group>
  );
}

// Loaded with next/dynamic (client only). Rendering pauses while the tile is off screen.
export default function AgentCoreCanvas({ isActive, isReducedMotion, isPoweredRef }: AgentCoreCanvasProps) {
  return (
    <Canvas
      frameloop={isActive && !isReducedMotion ? "always" : "demand"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.4, 7], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      fallback={null}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 4, 5]} intensity={2.4} />
      <AgentCore isReducedMotion={isReducedMotion} isPoweredRef={isPoweredRef} />
    </Canvas>
  );
}
