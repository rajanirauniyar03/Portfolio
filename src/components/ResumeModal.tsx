"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Printer, X } from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/profile";

export function ResumeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
        >
          <motion.div
            id="printable-resume"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border shadow-2xl"
            style={{
              backgroundColor: "var(--popover-bg)",
              borderColor: "var(--border)",
            }}
          >
            <div
              className="flex items-center justify-between border-b px-5 py-3.5 print:hidden"
              style={{ borderColor: "var(--border)" }}
            >
              <span
                className="text-xs font-medium"
                style={{ color: "var(--text-muted)" }}
              >
                Resume — {PROFILE.name}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-medium"
                  style={{
                    backgroundColor: "var(--cta-bg)",
                    color: "var(--cta-text)",
                  }}
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--text-muted)",
                  }}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto px-6 py-6 text-sm leading-relaxed sm:px-8">
              <header
                className="border-b pb-4 text-center"
                style={{ borderColor: "var(--border)" }}
              >
                <h2 className="text-2xl font-semibold tracking-tight">
                  {PROFILE.name}
                </h2>
                <p
                  className="mt-1 text-xs"
                  style={{ color: "var(--text-muted)" }}
                >
                  {PROFILE.email} &nbsp;|&nbsp; {PROFILE.phone}
                </p>
              </header>

              <section className="mt-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider">
                  Professional Summary
                </h3>
                <p
                  className="mt-1.5 text-[13px] leading-relaxed"
                  style={{ color: "var(--text-muted)" }}
                >
                  {PROFILE.summary}
                </p>
              </section>

              <section className="mt-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider">
                  Education
                </h3>
                <div className="mt-2 space-y-2">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.institution}
                      className="flex flex-col justify-between sm:flex-row"
                    >
                      <div>
                        <p className="text-[13px] font-medium">
                          {edu.institution}
                          {edu.location ? `, ${edu.location}` : ""}
                        </p>
                        <p
                          className="text-xs"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {edu.degree}
                        </p>
                      </div>
                      <div
                        className="text-xs sm:text-right"
                        style={{ color: "var(--text-subtle)" }}
                      >
                        <p>{edu.period}</p>
                        <p>
                          {edu.metricLabel}: {edu.metricValue}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mt-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider">
                  Technical Skills
                </h3>
                <div className="mt-1.5 space-y-1 text-[13px]">
                  {SKILL_GROUPS.map((g) => (
                    <p key={g.category} style={{ color: "var(--text-muted)" }}>
                      <strong
                        className="font-medium"
                        style={{ color: "var(--text)" }}
                      >
                        {g.category}:
                      </strong>{" "}
                      {g.items.join(", ")}
                    </p>
                  ))}
                </div>
              </section>

              <section className="mt-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider">
                  Professional Experience
                </h3>
                {EXPERIENCE.map((exp) => (
                  <div key={exp.organization} className="mt-2">
                    <div className="flex flex-col justify-between sm:flex-row">
                      <p className="text-[13px] font-medium">
                        {exp.role} – {exp.organization}
                      </p>
                      <span
                        className="text-xs"
                        style={{ color: "var(--text-subtle)" }}
                      >
                        {exp.period}
                      </span>
                    </div>
                    <ul
                      className="mt-1.5 list-disc space-y-1 pl-5 text-[13px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {exp.highlights.map((h) => (
                        <li key={h.text}>{h.text}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>

              <section className="mt-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider">
                  Projects
                </h3>
                <div className="mt-2 space-y-3">
                  {PROJECTS.map((p) => (
                    <div key={p.id}>
                      <p className="text-[13px] font-medium">
                        {p.title} – {p.subtitle}
                      </p>
                      <p
                        className="text-[11px]"
                        style={{ color: "var(--text-subtle)" }}
                      >
                        {p.stack.join(", ")}
                      </p>
                      <ul
                        className="mt-1 list-disc space-y-0.5 pl-5 text-xs"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {p.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider">
                    Achievements
                  </h3>
                  <ul
                    className="mt-1.5 list-disc space-y-1 pl-5 text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {ACHIEVEMENTS.map((a) => (
                      <li key={a.event}>{a.detail}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider">
                    Certifications
                  </h3>
                  <ul
                    className="mt-1.5 list-disc space-y-1 pl-5 text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {CERTIFICATIONS.map((c) => (
                      <li key={c.title}>
                        {c.title} – {c.issuer}, {c.date}
                        {c.score ? ` (${c.score})` : ""}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
