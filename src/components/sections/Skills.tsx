"use client";

import { Lock, Plug, Server, ShieldCheck, Sparkles, SquareTerminal, Workflow, type LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Logo } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillGroups, type Skill, type SkillGlyph, type SkillLevel } from "@/content/profile";
import { cn } from "@/lib/cn";

const GLYPHS: Record<SkillGlyph, LucideIcon> = {
  lock: Lock,
  shield: ShieldCheck,
  server: Server,
  workflow: Workflow,
  sparkles: Sparkles,
  terminal: SquareTerminal,
  plug: Plug,
};

// Every level has a text label, so colour is never the only signal.
const LEVELS: Record<SkillLevel, { tag: string; label: string; meaning: string; card: string; text: string }> = {
  core: {
    tag: "Core",
    label: "Core skill",
    meaning: "what I use every day at work",
    card: "border-accent/45 shadow-[0_0_28px_-12px_rgb(var(--accent-rgb)/0.7)] hover:border-accent",
    text: "text-accent",
  },
  proficient: {
    tag: "Pro",
    label: "Proficient",
    meaning: "shipped real projects with it",
    card: "border-teal/35 hover:border-teal/70",
    text: "text-teal",
  },
  familiar: {
    tag: "Fam",
    label: "Familiar",
    meaning: "used it, can pick it back up fast",
    card: "border-line-strong hover:border-paper/40",
    text: "text-muted",
  },
};

const TOTAL_SKILLS = skillGroups.reduce((total, group) => total + group.items.length, 0);

function toSlug(label: string) {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function SkillIcon({ skill }: { skill: Skill }) {
  if (skill.logo) {
    return <Logo name={skill.logo} isMono={skill.isMono} tint={skill.tint} className="size-9 text-paper" />;
  }
  const Glyph = GLYPHS[skill.glyph ?? "sparkles"];
  return <Glyph aria-hidden="true" className="size-8 text-accent" strokeWidth={1.6} />;
}

function SkillCard({ skill }: { skill: Skill }) {
  const level = LEVELS[skill.level];
  return (
    <li
      className={cn(
        "group relative flex min-h-40 flex-col items-center justify-center gap-3 rounded-2xl border bg-ink/55 px-4 pt-7 pb-5 text-center transition duration-300 hover:-translate-y-0.5",
        level.card,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-2.5 right-2.5 rounded-md border border-current/40 px-1.5 py-px font-mono text-[10px] tracking-wider uppercase",
          level.text,
        )}
      >
        {level.tag}
      </span>
      <span className="icon-tile flex size-16 items-center justify-center rounded-xl border border-line transition duration-300 group-hover:scale-105">
        <SkillIcon skill={skill} />
      </span>
      <span className="flex flex-col gap-1">
        <span className="font-display text-base leading-tight font-semibold text-paper">{skill.name}</span>
        <span className={cn("font-mono text-[11px] tracking-wide uppercase", level.text)}>{level.label}</span>
      </span>
    </li>
  );
}

export function Skills() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const activeGroup = skillGroups[activeIndex];

  // Arrow keys move from the focused tab (WAI-ARIA tabs pattern, automatic activation).
  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const lastIndex = skillGroups.length - 1;
    const nextIndex =
      event.key === "ArrowRight" ? (index === lastIndex ? 0 : index + 1)
      : event.key === "ArrowLeft" ? (index === 0 ? lastIndex : index - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? lastIndex
      : null;
    if (nextIndex === null) return;
    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <section id="skills" aria-labelledby="skills-title" className="page-gutter py-14 md:py-20">
      <div className="flex flex-col gap-8 md:gap-10">
        <SectionHeading
          kicker="skills"
          titleId="skills-title"
          description="The languages, frameworks and tools I actually work with, from what I use every day at PhilFirst to what I've shipped in side projects."
        >
          My <span className="font-serif font-normal text-accent italic">toolbox</span>
        </SectionHeading>

        <Reveal>
          <div className="overflow-hidden rounded-card border border-line-strong bg-surface/85 shadow-[0_24px_60px_-30px_rgb(0_0_0/0.8)] backdrop-blur-sm">
            {/* Window bar */}
            <div className="flex items-center justify-between gap-3 border-b border-line bg-surface-raised/70 px-5 py-3.5">
              <div className="flex min-w-0 items-center gap-3">
                <span aria-hidden="true" className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="size-2.5 rounded-full bg-[#febc2e]" />
                  <span className="size-2.5 rounded-full bg-[#28c840]" />
                </span>
                <p className="truncate font-mono text-xs text-muted md:text-sm">
                  ~/skills/<span className="text-accent">{toSlug(activeGroup.label)}</span>
                </p>
              </div>
              <p className="shrink-0 font-mono text-xs text-muted">
                {activeGroup.items.length} of {TOTAL_SKILLS} items
              </p>
            </div>

            <div className="flex flex-col gap-6 p-4 md:p-7">
              {/* Category tabs: a swipeable row on phones, wrapped and centred from sm up. */}
              <div
                role="tablist"
                aria-label="Skill categories"
                className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
              >
                {skillGroups.map((group, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={group.label}
                      ref={(element) => {
                        tabRefs.current[index] = element;
                      }}
                      type="button"
                      role="tab"
                      id={`${baseId}-tab-${index}`}
                      aria-selected={isActive}
                      aria-controls={`${baseId}-panel`}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActiveIndex(index)}
                      onKeyDown={(event) => handleTabKeyDown(event, index)}
                      className={cn(
                        "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 font-mono text-xs tracking-wide uppercase transition-colors",
                        isActive
                          ? "border-accent bg-accent text-ink"
                          : "border-line-strong text-paper/70 hover:border-accent/50 hover:text-paper",
                      )}
                    >
                      {group.label}
                      <span className={cn("text-[10px]", isActive ? "text-ink/60" : "text-muted")}>
                        {group.items.length}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-tab-${activeIndex}`}>
                {/* Keyed by tab so each category fades in fresh. */}
                <motion.ul
                  key={activeGroup.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4 min-[112rem]:grid-cols-5"
                >
                  {activeGroup.items.map((skill) => (
                    <SkillCard key={skill.name} skill={skill} />
                  ))}
                </motion.ul>
              </div>
            </div>

            {/* Legend */}
            <ul className="flex flex-col gap-2 border-t border-line bg-surface-raised/50 px-5 py-4 font-mono text-xs text-muted sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-8">
              {(Object.keys(LEVELS) as SkillLevel[]).map((key) => (
                <li key={key}>
                  <span className={LEVELS[key].text}>{LEVELS[key].label}</span> · {LEVELS[key].meaning}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
