"use client";

import { Award, Briefcase, GraduationCap, Trophy } from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
} from "@/data/profile";
import { Reveal, SectionHeading } from "./MotionPrimitives";

function highlightMetrics(text: string) {
  const regex = /(100\+|20\+|by 15\b)/;
  const splitRegex = /(100\+|20\+|by 15\b)/g;
  const parts = text.split(splitRegex);
  return parts.map((part, idx) =>
    regex.test(part) ? (
      <strong
        key={idx}
        className="font-semibold"
        style={{ color: "var(--text)" }}
      >
        {part}
      </strong>
    ) : (
      part
    )
  );
}

export function EducationExperienceSection() {
  return (
    <>
      {/* 04 / Education */}
      <section
        id="education"
        className="relative scroll-mt-20 px-5 py-14 sm:px-8 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            index="04"
            eyebrow="Academic Foundation"
            title="Education"
            accent="journey."
            subtitle="Computer Engineering studies at Gujarat Technological University following Higher Secondary Education in Kathmandu."
          />

          <div className="space-y-4">
            {EDUCATION.map((edu, idx) => (
              <Reveal key={edu.institution} delay={idx * 0.08}>
                <article className="card-surface flex flex-col gap-5 rounded-2xl p-6 transition-colors duration-300 hover:border-[var(--border-strong)] sm:flex-row sm:items-center sm:justify-between sm:p-7">
                  <div className="flex items-start gap-4 sm:items-center">
                    <div
                      className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl border font-mono text-xs font-semibold tracking-wider"
                      style={{
                        backgroundColor: "var(--accent-soft)",
                        borderColor: "var(--accent-border)",
                        color: "var(--accent)",
                      }}
                    >
                      <GraduationCap className="mb-0.5 h-3.5 w-3.5 opacity-80" />
                      <span>{edu.monogram}</span>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
                        {edu.institution}
                      </h3>
                      <p
                        className="mt-1 text-sm"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {edu.degree}
                        {edu.location ? ` · ${edu.location}` : ""}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:gap-1.5">
                    <span
                      className="font-mono text-xs"
                      style={{ color: "var(--text-subtle)" }}
                    >
                      {edu.period}
                    </span>
                    <span
                      className="rounded-full border px-3 py-1 font-mono text-xs font-medium"
                      style={{
                        backgroundColor: "var(--accent-soft)",
                        borderColor: "var(--accent-border)",
                        color: "var(--accent)",
                      }}
                    >
                      {edu.metricLabel}: {edu.metricValue}
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05 / Experience, Achievements & Certifications */}
      <section
        id="experience"
        className="relative scroll-mt-20 px-5 py-14 sm:px-8 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            index="05"
            eyebrow="Track Record"
            title="Experience &"
            accent="credentials."
            subtitle="Professional operations internship, national hackathon placements, and verified technical & analytics certifications."
          />

          {/* Vertical Hairline Experience Timeline (inspired by nishantr.in) */}
          <Reveal className="mb-14">
            <h3
              className="mb-6 flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase"
              style={{ color: "var(--text-subtle)" }}
            >
              <Briefcase className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
              Professional Experience
            </h3>

            <div className="relative pl-7 sm:pl-9">
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-[7px] w-px sm:left-[9px]"
                style={{ backgroundColor: "var(--border-strong)" }}
              />

              {EXPERIENCE.map((exp) => (
                <div key={exp.organization} className="relative">
                  {/* Hollow timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute top-2 -left-7 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-9 sm:h-5 sm:w-5"
                    style={{
                      backgroundColor: "var(--bg)",
                      borderColor: "var(--accent)",
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: "var(--accent)" }}
                    />
                  </span>

                  <article className="card-surface rounded-2xl p-6 sm:p-8">
                    <div className="flex flex-col justify-between gap-3 border-b pb-5 sm:flex-row sm:items-center" style={{ borderColor: "var(--border)" }}>
                      <div>
                        <p
                          className="font-mono text-xs"
                          style={{ color: "var(--accent)" }}
                        >
                          {exp.period}
                        </p>
                        <h4 className="mt-1.5 text-xl font-semibold tracking-tight sm:text-2xl">
                          {exp.role}{" "}
                          <span
                            className="font-serif text-xl font-normal italic sm:text-2xl"
                            style={{ color: "var(--accent)" }}
                          >
                            · {exp.organization}
                          </span>
                        </h4>
                      </div>
                      <span
                        className="w-fit rounded-full border px-3 py-1 font-mono text-[10px] tracking-wider uppercase"
                        style={{
                          backgroundColor: "var(--accent-soft)",
                          borderColor: "var(--accent-border)",
                          color: "var(--text-muted)",
                        }}
                      >
                        {exp.locationNote}
                      </span>
                    </div>

                    <p
                      className="mt-5 max-w-3xl text-sm leading-relaxed sm:text-[15px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {exp.summary}
                    </p>

                    <ul className="mt-5 space-y-3">
                      {exp.highlights.map((h) => (
                        <li
                          key={h.text}
                          className="flex gap-3 text-sm leading-relaxed sm:text-[15px]"
                          style={{ color: "var(--text-muted)" }}
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: "var(--accent)" }}
                          />
                          <span>{highlightMetrics(h.text)}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border px-2.5 py-1 font-mono text-[11px]"
                          style={{
                            backgroundColor: "var(--bg-elevated)",
                            borderColor: "var(--border)",
                            color: "var(--text-muted)",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Split Grid: Hackathon Achievements + Certifications */}
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Achievements */}
            <Reveal className="lg:col-span-5">
              <h3
                className="mb-5 flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase"
                style={{ color: "var(--text-subtle)" }}
              >
                <Trophy className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                Hackathon Achievements
              </h3>
              <div className="space-y-4">
                {ACHIEVEMENTS.map((ach) => (
                  <article
                    key={ach.event}
                    className="card-surface flex items-start gap-4 rounded-2xl p-5 transition-colors hover:border-[var(--border-strong)]"
                  >
                    <div
                      className="flex min-w-[74px] flex-col items-center justify-center rounded-2xl border px-2.5 py-2.5 text-center"
                      style={{
                        backgroundColor: "var(--accent-soft)",
                        borderColor: "var(--accent-border)",
                      }}
                    >
                      <span
                        className="font-mono text-xs font-semibold"
                        style={{ color: "var(--accent)" }}
                      >
                        {ach.rank}
                      </span>
                      <span
                        className="mt-0.5 font-mono text-[9px] uppercase"
                        style={{ color: "var(--text-subtle)" }}
                      >
                        {ach.year}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-[15px] font-semibold tracking-tight">
                        {ach.event}
                      </h4>
                      <p
                        className="mt-0.5 text-xs"
                        style={{ color: "var(--accent)" }}
                      >
                        {ach.organizer}
                      </p>
                      <p
                        className="mt-1.5 text-xs leading-relaxed"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {ach.detail}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>

            {/* Certifications & Professional Development */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <h3
                className="mb-5 flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase"
                style={{ color: "var(--text-subtle)" }}
              >
                <Award className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                Certifications &amp; Professional Development
              </h3>
              <div className="card-surface divide-y rounded-2xl" style={{ borderColor: "var(--border)" }}>
                {CERTIFICATIONS.map((cert) => (
                  <article
                    key={cert.title}
                    className="flex flex-col justify-between gap-3 p-5 transition-colors hover:bg-[var(--bg-surface)] sm:flex-row sm:items-center sm:px-6"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="font-mono text-[10px] tracking-[0.14em] uppercase"
                          style={{ color: "var(--text-subtle)" }}
                        >
                          {cert.kind}
                        </span>
                        {cert.score && (
                          <span
                            className="rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium"
                            style={{
                              backgroundColor: "var(--accent-soft)",
                              borderColor: "var(--accent-border)",
                              color: "var(--accent)",
                            }}
                          >
                            {cert.score}
                          </span>
                        )}
                      </div>
                      <h4 className="mt-1.5 text-[15px] font-semibold tracking-tight sm:text-base">
                        {cert.title}
                      </h4>
                      <p
                        className="mt-0.5 text-xs sm:text-[13px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {cert.issuer}
                      </p>
                    </div>
                    <span
                      className="shrink-0 font-mono text-xs"
                      style={{ color: "var(--text-subtle)" }}
                    >
                      {cert.date}
                    </span>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
