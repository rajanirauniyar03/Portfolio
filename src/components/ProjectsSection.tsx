"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  GitBranch,
  Layers,
  Mail,
  X,
} from "lucide-react";
import { PROFILE, PROJECTS, type ProjectItem } from "@/data/profile";
import { Reveal, SectionHeading } from "./MotionPrimitives";
import { ProjectVisualPreview } from "./ProjectPreviews";

function ProjectCard({
  project,
  onSelect,
  index,
}: {
  project: ProjectItem;
  onSelect: (p: ProjectItem) => void;
  index: number;
}) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <Reveal delay={index * 0.08}>
      <article
        onMouseMove={onMouseMove}
        onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
        className="card-surface group relative overflow-hidden rounded-2xl p-5 transition-colors duration-300 hover:border-[var(--border-strong)] sm:p-7"
      >
        {/* Subtle cursor spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgba(167,139,250,0.14), transparent 60%)`,
          }}
        />

        <div className="relative grid gap-7 lg:grid-cols-12 lg:items-center">
          {/* Interactive Architectural Preview */}
          <div className="min-h-[180px] lg:col-span-5 lg:h-[220px]">
            <ProjectVisualPreview id={project.id} />
          </div>

          {/* Content Column */}
          <div className="flex flex-col lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 font-mono text-[11px]">
                <span style={{ color: "var(--accent)" }}>{project.index}</span>
                <span style={{ color: "var(--border-strong)" }}>/</span>
                <span
                  className="tracking-[0.14em] uppercase"
                  style={{ color: "var(--text-subtle)" }}
                >
                  {project.tag}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className="rounded-full border px-2.5 py-0.5 font-mono text-[10px]"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    borderColor: "var(--accent-border)",
                    color: "var(--accent)",
                  }}
                >
                  {project.roleLabel}
                </span>
                <span
                  className="hidden rounded-full border px-2.5 py-0.5 font-mono text-[10px] sm:inline-block"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--text-subtle)",
                  }}
                >
                  {project.keyCountLabel}
                </span>
              </div>
            </div>

            <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
              {project.title}
            </h3>
            <p
              className="mt-0.5 font-serif text-lg italic"
              style={{ color: "var(--accent)" }}
            >
              {project.subtitle}
            </p>

            <p
              className="mt-3 text-sm leading-relaxed sm:text-[15px]"
              style={{ color: "var(--text-muted)" }}
            >
              {project.summary}
            </p>

            {/* Tech Stack Chips */}
            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border px-2.5 py-1 font-mono text-[11px]"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border)",
                    color: "var(--text-muted)",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Row */}
            <div
              className="mt-6 flex flex-wrap items-center gap-3 border-t pt-5"
              style={{ borderColor: "var(--border)" }}
            >
              <button
                type="button"
                onClick={() => onSelect(project)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium transition-transform duration-200 hover:-translate-y-0.5 sm:text-[13px]"
                style={{
                  backgroundColor: "var(--cta-bg)",
                  color: "var(--cta-text)",
                }}
              >
                Explore Architecture
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-medium transition-colors hover:border-[var(--border-strong)] sm:text-[13px]"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--text)",
                  }}
                >
                  <GitBranch className="h-3.5 w-3.5" />
                  GitHub Repo
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ) : (
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    `Repository Request — ${project.title}`
                  )}`}
                  className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-medium transition-colors hover:border-[var(--border-strong)] sm:text-[13px]"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--text-muted)",
                  }}
                >
                  <GitBranch className="h-3.5 w-3.5" />
                  Request Repo Link
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function ProjectDrawer({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const [activeRoleIdx, setActiveRoleIdx] = useState(0);

  useEffect(() => {
    setActiveRoleIdx(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  const activeRole = project?.roles[activeRoleIdx];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="overlay-surface flex h-full w-full max-w-xl flex-col overflow-y-auto border-l p-6 sm:p-8"
            style={{ borderColor: "var(--border)" }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p
                  className="font-mono text-[11px] tracking-[0.18em] uppercase"
                  style={{ color: "var(--accent)" }}
                >
                  Case Study {project.index} · {project.tag}
                </p>
                <h3
                  id="drawer-project-title"
                  className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p
                  className="mt-1 font-serif text-xl italic"
                  style={{ color: "var(--accent)" }}
                >
                  {project.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors hover:border-[var(--border-strong)]"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-muted)",
                }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 h-[190px] shrink-0">
              <ProjectVisualPreview id={project.id} />
            </div>

            {/* Workflow Strip */}
            <div className="mt-7">
              <h4
                className="mb-3 flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase"
                style={{ color: "var(--text-subtle)" }}
              >
                <Layers className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                Core Workflow Stages
              </h4>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {project.workflows.map((wf, i) => (
                  <div
                    key={wf}
                    className="rounded-2xl border p-3"
                    style={{
                      backgroundColor: "var(--bg-elevated)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <span
                      className="font-mono text-[10px]"
                      style={{ color: "var(--accent)" }}
                    >
                      0{i + 1}
                    </span>
                    <p className="mt-1 text-xs font-medium leading-snug">{wf}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Role Switcher */}
            <div className="mt-7">
              <h4
                className="mb-3 font-mono text-[11px] tracking-[0.16em] uppercase"
                style={{ color: "var(--text-subtle)" }}
              >
                Interactive Role Breakdown
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.roles.map((r, i) => (
                  <button
                    key={r.name}
                    type="button"
                    onClick={() => setActiveRoleIdx(i)}
                    className="cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors"
                    style={{
                      backgroundColor:
                        i === activeRoleIdx ? "var(--accent-soft)" : "transparent",
                      borderColor:
                        i === activeRoleIdx
                          ? "var(--border-strong)"
                          : "var(--border)",
                      color:
                        i === activeRoleIdx
                          ? "var(--text)"
                          : "var(--text-muted)",
                    }}
                  >
                    {r.name}
                  </button>
                ))}
              </div>

              {activeRole && (
                <div
                  className="mt-3 rounded-2xl border p-4"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border)",
                  }}
                >
                  <p className="text-sm font-medium">{activeRole.name}</p>
                  <p
                    className="mt-1 text-xs leading-relaxed sm:text-[13px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {activeRole.responsibility}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {activeRole.focusAreas.map((fa) => (
                      <span
                        key={fa}
                        className="rounded-md border px-2 py-0.5 font-mono text-[10px]"
                        style={{
                          backgroundColor: "var(--accent-soft)",
                          borderColor: "var(--accent-border)",
                          color: "var(--accent)",
                        }}
                      >
                        {fa}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Key Contributions */}
            <div className="mt-7">
              <h4
                className="mb-3 font-mono text-[11px] tracking-[0.16em] uppercase"
                style={{ color: "var(--text-subtle)" }}
              >
                Implementation Highlights
              </h4>
              <ul className="space-y-2.5">
                {project.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex gap-2.5 text-sm leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <CheckCircle2
                      className="mt-1 h-3.5 w-3.5 shrink-0"
                      style={{ color: "var(--accent)" }}
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="mt-7 rounded-2xl border p-4"
              style={{
                backgroundColor: "var(--accent-soft)",
                borderColor: "var(--accent-border)",
              }}
            >
              <p
                className="font-mono text-[10px] tracking-[0.16em] uppercase"
                style={{ color: "var(--accent)" }}
              >
                Architecture Note
              </p>
              <p
                className="mt-1.5 text-xs leading-relaxed sm:text-[13px]"
                style={{ color: "var(--text)" }}
              >
                {project.architectureNote}
              </p>
            </div>

            {/* Footer CTAs */}
            <div
              className="mt-auto flex flex-wrap gap-3 border-t pt-6"
              style={{ borderColor: "var(--border)" }}
            >
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium"
                  style={{
                    backgroundColor: "var(--cta-bg)",
                    color: "var(--cta-text)",
                  }}
                >
                  <GitBranch className="h-4 w-4" />
                  Open GitHub Repository
                </a>
              ) : (
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    `Inquiry about ${project.title}`
                  )}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium"
                  style={{
                    backgroundColor: "var(--cta-bg)",
                    color: "var(--cta-text)",
                  }}
                >
                  <Mail className="h-4 w-4" />
                  Discuss / Request Repo
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full border px-5 py-3 text-sm font-medium"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-muted)",
                }}
              >
                Close
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="relative scroll-mt-20 px-5 py-14 sm:px-8 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          index="03"
          eyebrow="Selected Work"
          title="Featured"
          accent="projects."
          subtitle="Centralized, role-based web applications engineered for clarity, workflow tracking, and real-world administration."
        />

        <div className="space-y-6">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setActiveProject}
            />
          ))}
        </div>
      </div>

      <ProjectDrawer
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
