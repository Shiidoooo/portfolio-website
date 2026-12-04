"use client";

import { useInView, useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// WebGL only exists in the browser, and loading it separately keeps three.js out of the first bundle.
const AgentCoreCanvas = dynamic(() => import("./AgentCoreCanvas"), { ssr: false });

// The AI tools I work with every day, shown as a mock agent log.
const STATUS_LINES = [
  "claude code: on it",
  "spawning subagents…",
  "mcp.connect(github)",
  "loading agent skills…",
  "codex: reviewing diff",
  "gemini: analyzing",
  "ship it ✓",
];
const STATUS_INTERVAL_MS = 1600;

// Hero tile: a cel-shaded "agent core" with orbiting satellites. Hover powers it up.
export function AgentCore() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isPoweredRef = useRef(false);
  const isInView = useInView(containerRef);
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [statusIndex, setStatusIndex] = useState(0);
  const [isPowered, setIsPowered] = useState(false);

  useEffect(() => {
    if (!isInView || shouldReduceMotion) return;
    const intervalId = window.setInterval(
      () => setStatusIndex((index) => (index + 1) % STATUS_LINES.length),
      STATUS_INTERVAL_MS,
    );
    return () => window.clearInterval(intervalId);
  }, [isInView, shouldReduceMotion]);

  function setPower(isOn: boolean) {
    isPoweredRef.current = isOn;
    setIsPowered(isOn);
  }

  return (
    <div
      ref={containerRef}
      className="relative h-full min-h-96 overflow-hidden"
      onPointerEnter={() => setPower(true)}
      onPointerLeave={() => setPower(false)}
    >
      {/* Anime speed lines, shown while powered up. */}
      <div
        aria-hidden="true"
        className="speed-lines pointer-events-none absolute top-1/2 left-1/2 aspect-square h-[160%] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500"
        style={{ opacity: isPowered && !shouldReduceMotion ? 1 : 0 }}
      />

      <div aria-hidden="true" className="absolute inset-0">
        <AgentCoreCanvas isActive={isInView} isReducedMotion={shouldReduceMotion} isPoweredRef={isPoweredRef} />
      </div>

      <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between font-mono text-[11px] text-muted">
        <span>agent.core()</span>
        <span className="flex items-center gap-1.5">
          <span aria-hidden="true" className="pulse-dot size-1.5 rounded-full bg-accent" />
          online
        </span>
      </div>

      <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 font-mono text-[11px]">
        <span className="truncate rounded-md border border-accent/30 bg-ink/70 px-2 py-1 text-accent backdrop-blur-sm">
          {STATUS_LINES[statusIndex]}
        </span>
        <span className="shrink-0 text-muted">
          <span className="pointer-coarse:hidden">{isPowered ? "power up!" : "hover me"}</span>
          <span className="hidden pointer-coarse:inline">tap me</span>
        </span>
      </div>
    </div>
  );
}
