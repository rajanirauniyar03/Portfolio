"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart2,
  Briefcase,
  Code2,
  Database,
  Globe,
  Sparkles,
  Terminal,
  Users,
} from "lucide-react";
import { SKILL_GROUPS, type SkillCategory } from "@/data/profile";
import { Reveal, SectionHeading } from "./MotionPrimitives";

const CATEGORY_ICON: Record<SkillCategory, React.ComponentType<{ className?: string }>> = {
  "Programming Languages": Terminal,
  "Web Development": Globe,
  Databases: Database,
  "Data Analytics & Visualization": BarChart2,
  "Business Analysis": Briefcase,
  "Professional Skills": Users,
};

const FILTER_TABS: Array<{ key: "ALL" | SkillCategory; label: string }> = [
  { key: "ALL", label: "All Domains" },
  ...SKILL_GROUPS.map((g) => ({ key: g.category, label: g.shortLabel })),
];

export function SkillsSection() {
  const [selected, setSelected] = useState<"ALL" | SkillCategory>("ALL");

  const visibleGroups =
    selected === "ALL"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.category === selected);

  return (
    <section
      id="skills"
      className="relative scroll-mt-20 px-5 py-14 sm:px-8 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          index="02"
          eyebrow="Capabilities"
          title="Skills &"
          accent="toolkit."
          subtitle="Organized directly across programming, full-stack web development, databases, analytics, and operational strengths."
        />

        {/* Category Filter Tabs */}
        <Reveal className="mb-7 sm:mb-9">
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const active = selected === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelected(tab.key)}
                  className="relative shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors sm:px-4 sm:py-2 sm:text-[13px]"
                  style={{
                    borderColor: active ? "var(--border-strong)" : "var(--border)",
                    color: active ? "var(--text)" : "var(--text-muted)",
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full"
                      style={{ backgroundColor: "var(--accent-soft)" }}
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Monochrome-Lavender Chip Grid inspired by nishantr.in discipline */}
        <motion.div
          layout
          className={`grid gap-5 ${
            selected === "ALL" ? "md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => {
              const Icon = CATEGORY_ICON[group.category];
              return (
                <motion.article
                  layout
                  key={group.category}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="card-surface group flex flex-col rounded-2xl p-5 transition-colors duration-300 hover:border-[var(--border-strong)] sm:p-6"
                >
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-xl border transition-colors group-hover:border-[var(--border-strong)]"
                        style={{
                          backgroundColor: "var(--accent-soft)",
                          borderColor: "var(--border)",
                          color: "var(--accent)",
                        }}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="text-[15px] font-semibold tracking-tight">
                          {group.category}
                        </h3>
                        <p
                          className="font-mono text-[10px] tracking-[0.14em] uppercase"
                          style={{ color: "var(--text-subtle)" }}
                        >
                          {group.items.length} listed
                        </p>
                      </div>
                    </div>
                    <Code2
                      className="h-4 w-4 opacity-25 transition-opacity group-hover:opacity-60"
                      style={{ color: "var(--accent)" }}
                      aria-hidden="true"
                    />
                  </div>

                  <p
                    className="mb-4 text-xs leading-relaxed sm:text-[13px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {group.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-1.5 sm:gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[10.5px] font-medium transition-colors duration-200 hover:border-[var(--border-strong)] hover:text-[var(--text)] sm:text-[11px]"
                        style={{
                          backgroundColor: "var(--bg-surface)",
                          borderColor: "var(--border)",
                          color: "var(--text-muted)",
                        }}
                      >
                        <Sparkles
                          className="h-2.5 w-2.5 shrink-0 opacity-65"
                          style={{ color: "var(--accent)" }}
                          aria-hidden="true"
                        />
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
