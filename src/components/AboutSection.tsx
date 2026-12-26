"use client";

import { ArrowUpRight, BarChart3, Compass, Layers, MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Reveal, SectionHeading } from "./MotionPrimitives";

const PILLARS = [
  {
    icon: Layers,
    title: "Web Application Systems",
    detail:
      "Role-based platforms built with JavaScript, React.js, Node.js, Express.js, MongoDB, and Firebase.",
  },
  {
    icon: BarChart3,
    title: "Data & Business Analytics",
    detail:
      "MS Excel (Pivot Tables, VLOOKUP, Dashboarding), Power BI, and Zoho Analytics paired with structured interpretation.",
  },
  {
    icon: Compass,
    title: "Operations & Communication",
    detail:
      "Customer coordination, booking accuracy, and documentation workflows honed across 100+ traveler itineraries.",
  },
];

export function AboutSection({ onOpenResume }: { onOpenResume: () => void }) {
  return (
    <section id="about" className="relative scroll-mt-20 px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Engineering with"
          accent="clarity."
          subtitle="A grounded blend of computer engineering fundamentals, analytical thinking, and calm operational execution."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Narrative */}
          <Reveal className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p
                className="font-serif text-2xl leading-[1.32] italic sm:text-3xl lg:text-[2.1rem]"
                style={{ color: "var(--text)" }}
              >
                &ldquo;From classroom fundamentals in Balkhu to building multi-role
                systems at{" "}
                <span style={{ color: "var(--accent)" }}>
                  Gujarat Technological University
                </span>
                .&rdquo;
              </p>

              <div
                className="mt-7 space-y-4 text-[15px] leading-[1.78] sm:text-base"
                style={{ color: "var(--text-muted)" }}
              >
                {PROFILE.aboutNarrative.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors hover:border-[var(--border-strong)]"
                style={{
                  backgroundColor: "var(--accent-soft)",
                  borderColor: "var(--border)",
                  color: "var(--text)",
                }}
              >
                Read Full Resume Summary
                <ArrowUpRight className="h-4 w-4" style={{ color: "var(--accent)" }} />
              </button>

              <span
                className="inline-flex items-center gap-1.5 font-mono text-xs"
                style={{ color: "var(--text-subtle)" }}
              >
                <MapPin className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                {PROFILE.locationPath}
              </span>
            </div>
          </Reveal>

          {/* Right Bento Summary */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="card-surface rounded-2xl p-5 sm:p-6">
              <div className="relative flex items-center justify-between border-b pb-4" style={{ borderColor: "var(--border-subtle)" }}>
                <span
                  className="font-mono text-[11px] tracking-[0.18em] uppercase"
                  style={{ color: "var(--text-subtle)" }}
                >
                  Profile Snapshot
                </span>
                <span
                  className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    borderColor: "var(--accent-border)",
                    color: "var(--accent)",
                  }}
                >
                  Class of 2027
                </span>
              </div>

              <div className="relative mt-5 space-y-5">
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={pillar.title} className="flex gap-3.5">
                      <div
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
                        style={{
                          backgroundColor: "var(--accent-soft)",
                          borderColor: "var(--border)",
                          color: "var(--accent)",
                        }}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold">{pillar.title}</h3>
                        <p
                          className="mt-1 text-xs leading-relaxed sm:text-[13px]"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                className="relative mt-6 grid grid-cols-2 gap-3 border-t pt-5"
                style={{ borderColor: "var(--border)" }}
              >
                <div>
                  <p
                    className="font-mono text-[10px] tracking-[0.18em] uppercase"
                    style={{ color: "var(--text-subtle)" }}
                  >
                    Degree
                  </p>
                  <p className="mt-1 text-sm font-medium">B.E. Computer Engg.</p>
                </div>
                <div>
                  <p
                    className="font-mono text-[10px] tracking-[0.18em] uppercase"
                    style={{ color: "var(--text-subtle)" }}
                  >
                    Academic Standing
                  </p>
                  <p className="mt-1 text-sm font-medium">8.65 / 10 CGPA</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
