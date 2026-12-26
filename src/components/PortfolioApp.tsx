"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BarChart3,
  Briefcase,
  Check,
  Code2,
  Database,
  FileCode2,
  FolderGit2,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  Moon,
  Phone,
  Server,
  Sun,
  Terminal,
  Trophy,
  Users,
  X,
} from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  type ProjectItem,
} from "@/data/profile";
import { AvatarPortrait } from "./AvatarPortrait";
import { QuickContactFab } from "./QuickContactFab";
import { ResumeModal } from "./ResumeModal";
import { useTheme } from "./ThemeProvider";

const GitHubMark = ({ className = "h-3.5 w-3.5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
  </svg>
);

const LinkedInMark = ({ className = "h-3.5 w-3.5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z" />
  </svg>
);

const TECH_STACK: Array<{
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { label: "C++", icon: Terminal },
  { label: "Python", icon: FileCode2 },
  { label: "JavaScript", icon: Code2 },
  { label: "SQL", icon: Database },
  { label: "C", icon: Terminal },
  { label: "Go", icon: Terminal },
  { label: "R", icon: BarChart3 },
  { label: "HTML", icon: Globe },
  { label: "CSS", icon: Layers },
  { label: "React.js", icon: Code2 },
  { label: "Next.js", icon: Globe },
  { label: "Tailwind CSS", icon: Layers },
  { label: "Node.js", icon: Server },
  { label: "Express.js", icon: Server },
  { label: "REST APIs", icon: Server },
  { label: "MongoDB", icon: Database },
  { label: "Firebase", icon: Database },
  { label: "Cloud Firestore", icon: Database },
  { label: "MS Excel", icon: BarChart3 },
  { label: "Power BI", icon: BarChart3 },
  { label: "Zoho Analytics", icon: BarChart3 },
  { label: "Business Analysis", icon: Briefcase },
  { label: "Leadership", icon: Users },
];

function boldMetrics(text: string) {
  const regex = /(100\+|20\+|by 15\b)/;
  const parts = text.split(/(100\+|20\+|by 15\b)/g);
  return parts.map((part, i) =>
    regex.test(part) ? (
      <strong key={i} className="font-semibold" style={{ color: "var(--text)" }}>
        {part}
      </strong>
    ) : (
      part
    )
  );
}

function SectionTitle({
  children,
  italic = false,
  note,
}: {
  children: React.ReactNode;
  italic?: boolean;
  note?: string;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-baseline gap-2">
      <h2
        className={`text-lg font-semibold tracking-tight sm:text-[19px] ${
          italic ? "italic" : ""
        }`}
      >
        {children}
        <span
          className="ml-1.5 font-normal"
          style={{ color: "var(--text-subtle)" }}
          aria-hidden="true"
        >
          #
        </span>
      </h2>
      {note && (
        <span className="text-xs" style={{ color: "var(--text-subtle)" }}>
          {note}
        </span>
      )}
    </div>
  );
}

function FadeSection({
  id,
  children,
  delay = 0,
}: {
  id?: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      className="mt-12 sm:mt-14"
    >
      {children}
    </motion.section>
  );
}

function ProjectDetailModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    setRoleIdx(0);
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

  const role = project?.roles[roleIdx];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-xl border p-5 shadow-2xl sm:p-6"
            style={{
              backgroundColor: "var(--popover-bg)",
              borderColor: "var(--border)",
            }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3
                  id="project-modal-title"
                  className="text-lg font-semibold tracking-tight"
                >
                  {project.title}
                </h3>
                <p
                  className="mt-0.5 text-xs"
                  style={{ color: "var(--text-muted)" }}
                >
                  {project.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md border"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-muted)",
                }}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-5">
              <p
                className="mb-2 text-[11px] font-medium uppercase tracking-wider"
                style={{ color: "var(--text-subtle)" }}
              >
                Workflows
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.workflows.map((wf, i) => (
                  <span
                    key={wf}
                    className="rounded-md border px-2.5 py-1 text-[11px]"
                    style={{
                      backgroundColor: "var(--chip-bg)",
                      borderColor: "var(--chip-border)",
                      color: "var(--chip-text)",
                    }}
                  >
                    {i + 1}. {wf}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <p
                className="mb-2 text-[11px] font-medium uppercase tracking-wider"
                style={{ color: "var(--text-subtle)" }}
              >
                User Roles
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.roles.map((r, i) => (
                  <button
                    key={r.name}
                    type="button"
                    onClick={() => setRoleIdx(i)}
                    className="cursor-pointer rounded-md border px-3 py-1 text-xs font-medium transition-colors"
                    style={{
                      backgroundColor:
                        i === roleIdx ? "var(--cta-bg)" : "transparent",
                      borderColor:
                        i === roleIdx ? "var(--cta-bg)" : "var(--border)",
                      color:
                        i === roleIdx ? "var(--cta-text)" : "var(--text-muted)",
                    }}
                  >
                    {r.name}
                  </button>
                ))}
              </div>
              {role && (
                <div
                  className="mt-2.5 rounded-lg border p-3.5"
                  style={{
                    backgroundColor: "var(--bg)",
                    borderColor: "var(--border)",
                  }}
                >
                  <p className="text-xs font-medium">{role.name}</p>
                  <p
                    className="mt-1 text-xs leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {role.responsibility}
                  </p>
                </div>
              )}
            </div>

            <ul
              className="mt-5 space-y-2 border-t pt-4 text-[13px] leading-relaxed"
              style={{
                borderColor: "var(--border)",
                color: "var(--text-muted)",
              }}
            >
              {project.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span style={{ color: "var(--text-subtle)" }}>•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md px-4 py-2 text-xs font-medium"
                  style={{
                    backgroundColor: "var(--cta-bg)",
                    color: "var(--cta-text)",
                  }}
                >
                  <FolderGit2 className="h-3.5 w-3.5" />
                  Code Repository
                </a>
              ) : (
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    `Repository Request — ${project.title}`
                  )}`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md px-4 py-2 text-xs font-medium"
                  style={{
                    backgroundColor: "var(--cta-bg)",
                    color: "var(--cta-text)",
                  }}
                >
                  <Mail className="h-3.5 w-3.5" />
                  Request Repo Link
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-md border px-4 py-2 text-xs font-medium"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-muted)",
                }}
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function PortfolioApp() {
  const { theme, toggleTheme, mounted } = useTheme();
  const [resumeOpen, setResumeOpen] = useState(false);
  const [quickContactOpen, setQuickContactOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen">
        <main className="mx-auto w-full max-w-[650px] px-5 pt-10 pb-20 sm:px-6 sm:pt-16">
          {/* HERO — Exact nishantr.in editorial minimalism */}
          <section id="hero">
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                <AvatarPortrait />
                <div className="min-w-0">
                  <h1 className="truncate text-xl font-semibold tracking-tight sm:text-2xl">
                    {PROFILE.name}
                    <span
                      className="ml-1 font-light"
                      style={{ color: "var(--text-subtle)" }}
                      aria-hidden="true"
                    >
                      |
                    </span>
                  </h1>
                  <p
                    className="mt-0.5 truncate text-xs sm:text-[13.5px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Computer Engineering · GTU
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium transition-opacity hover:opacity-75 sm:text-[13px]"
                  style={{ color: "var(--text)" }}
                >
                  <span>Resume</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
                </button>

                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={
                    mounted
                      ? theme === "dark"
                        ? "Switch to light mode"
                        : "Switch to dark mode"
                      : "Toggle theme"
                  }
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border transition-colors hover:border-[var(--border-strong)]"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface)",
                    color: "var(--text)",
                  }}
                >
                  {mounted && theme === "light" ? (
                    <Moon className="h-3.5 w-3.5" />
                  ) : (
                    <Sun className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            <hr
              className="my-6 border-0 border-t"
              style={{ borderColor: "var(--border)" }}
            />

            <p
              className="text-[14.5px] leading-[1.68] sm:text-[15px]"
              style={{ color: "var(--text-muted)" }}
            >
              Computer Engineering undergraduate at Gujarat Technological
              University (
              <strong className="font-medium" style={{ color: "var(--text)" }}>
                8.65/10 CGPA
              </strong>
              ) building role-based web applications in React, Node.js, MongoDB
              &amp; Firebase — alongside data analytics and travel operations
              experience.
            </p>

            {/* Primary CTA Row */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setQuickContactOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md px-4 py-2 text-[13px] font-medium transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: "var(--cta-bg)",
                  color: "var(--cta-text)",
                }}
              >
                <Mail className="h-3.5 w-3.5" />
                Get in Touch
              </button>

              {PROFILE.githubUrl && (
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 text-[13px] font-medium transition-colors hover:border-[var(--border-strong)]"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface)",
                    color: "var(--text)",
                  }}
                >
                  <GitHubMark className="h-3.5 w-3.5" />
                  GitHub
                </a>
              )}

              {PROFILE.linkedinUrl && (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 text-[13px] font-medium transition-colors hover:border-[var(--border-strong)]"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface)",
                    color: "var(--text)",
                  }}
                >
                  <LinkedInMark className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              )}

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3.5 py-2 text-[13px] font-medium transition-colors hover:border-[var(--border-strong)]"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                  color: "var(--text)",
                }}
              >
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Mail className="h-3.5 w-3.5 opacity-75" />
                )}
                <span>{copiedEmail ? "Copied!" : "Email"}</span>
              </button>

              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 text-[13px] font-medium transition-colors hover:border-[var(--border-strong)]"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                  color: "var(--text)",
                }}
              >
                <Phone className="h-3.5 w-3.5 opacity-75" />
                Call
              </a>
            </div>
          </section>

          {/* EDUCATION */}
          <FadeSection id="education">
            <SectionTitle>Education</SectionTitle>
            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.institution}
                  className="flex items-start justify-between gap-4 sm:items-center"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--surface)",
                        color: "var(--text)",
                      }}
                    >
                      {edu.monogram === "GTU" ? (
                        <GraduationCap className="h-4 w-4 opacity-85" />
                      ) : (
                        edu.monogram
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[14.5px] font-semibold leading-snug sm:text-[15px]">
                        {edu.institution}
                        {edu.location ? `, ${edu.location}` : ""}
                      </h3>
                      <p
                        className="mt-0.5 text-xs sm:text-[13px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {edu.degree} ·{" "}
                        <strong
                          className="font-medium"
                          style={{ color: "var(--text)" }}
                        >
                          {edu.metricLabel}: {edu.metricValue}
                        </strong>
                      </p>
                    </div>
                  </div>

                  <span
                    className="shrink-0 text-right text-xs whitespace-nowrap sm:text-[13px]"
                    style={{ color: "var(--text-subtle)" }}
                  >
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </FadeSection>

          {/* TECH-STACK — Monochrome Icon + Label Chips */}
          <FadeSection id="tech-stack">
            <SectionTitle italic>Tech-Stack</SectionTitle>
            <div className="flex flex-wrap gap-2">
              {TECH_STACK.map((item) => {
                const Icon = item.icon;
                return (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[12px] font-medium transition-colors hover:border-[var(--border-strong)] sm:text-[12.5px]"
                    style={{
                      backgroundColor: "var(--chip-bg)",
                      borderColor: "var(--chip-border)",
                      color: "var(--chip-text)",
                    }}
                  >
                    <Icon className="h-3.5 w-3.5 opacity-80" />
                    {item.label}
                  </span>
                );
              })}
            </div>
          </FadeSection>

          {/* PROJECTS — Clean Bordered Cards */}
          <FadeSection id="projects">
            <SectionTitle note="(selected work)">Projects</SectionTitle>
            <div className="space-y-4">
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="rounded-lg border transition-colors hover:border-[var(--border-strong)]"
                  style={{
                    backgroundColor: "var(--surface)",
                    borderColor: "var(--border)",
                  }}
                >
                  <div className="p-4 sm:p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <h3 className="text-[15px] font-semibold tracking-tight">
                          {project.title}
                        </h3>
                        <p
                          className="mt-0.5 text-xs"
                          style={{ color: "var(--text-subtle)" }}
                        >
                          {project.subtitle}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors hover:border-[var(--border-strong)]"
                          style={{
                            borderColor: "var(--border)",
                            color: "var(--text)",
                          }}
                        >
                          <Globe className="h-3 w-3" />
                          Details
                        </button>

                        {project.repoUrl ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-opacity hover:opacity-90"
                            style={{
                              backgroundColor: "var(--cta-bg)",
                              color: "var(--cta-text)",
                            }}
                          >
                            <FolderGit2 className="h-3 w-3" />
                            Code
                          </a>
                        ) : (
                          <a
                            href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                              `Repository Request — ${project.title}`
                            )}`}
                            className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-opacity hover:opacity-90"
                            style={{
                              backgroundColor: "var(--cta-bg)",
                              color: "var(--cta-text)",
                            }}
                          >
                            <FolderGit2 className="h-3 w-3" />
                            Code
                          </a>
                        )}
                      </div>
                    </div>

                    <p
                      className="mt-3 text-[13.5px] leading-relaxed"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {project.summary}
                    </p>
                  </div>

                  <div
                    className="flex flex-wrap gap-1.5 border-t px-4 py-3 sm:px-5"
                    style={{ borderColor: "var(--border)" }}
                  >
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border px-2 py-0.5 text-[11px]"
                        style={{
                          backgroundColor: "var(--bg)",
                          borderColor: "var(--border)",
                          color: "var(--text-muted)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </FadeSection>

          {/* EXPERIENCES & ACHIEVEMENTS — Vertical Timeline */}
          <FadeSection id="experience">
            <SectionTitle>Experiences and Achievements</SectionTitle>
            <div className="relative pl-6 sm:pl-7">
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-[5px] w-px"
                style={{ backgroundColor: "var(--border)" }}
              />

              <div className="space-y-8">
                {/* Internship */}
                {EXPERIENCE.map((exp) => (
                  <div key={exp.organization} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 -left-6 h-2.5 w-2.5 rounded-full border-2 sm:-left-7"
                      style={{
                        backgroundColor: "var(--node-bg)",
                        borderColor: "var(--node-border)",
                      }}
                    />
                    <p
                      className="text-xs"
                      style={{ color: "var(--text-subtle)" }}
                    >
                      {exp.period}
                    </p>
                    <h3 className="mt-1 text-[15px] font-semibold">
                      {exp.role}{" "}
                      <span
                        className="font-normal"
                        style={{ color: "var(--text-subtle)" }}
                      >
                        · {exp.organization}
                      </span>
                    </h3>
                    <ul
                      className="mt-2.5 space-y-1.5 text-[13.5px] leading-relaxed"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {exp.highlights.map((h) => (
                        <li key={h.text} className="flex gap-2">
                          <span style={{ color: "var(--text-subtle)" }}>•</span>
                          <span>{boldMetrics(h.text)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                {/* Hackathon Achievements */}
                {ACHIEVEMENTS.map((ach) => (
                  <div key={ach.event} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 -left-6 h-2.5 w-2.5 rounded-full border-2 sm:-left-7"
                      style={{
                        backgroundColor: "var(--node-bg)",
                        borderColor: "var(--node-border)",
                      }}
                    />
                    <p
                      className="flex items-center gap-1.5 text-xs"
                      style={{ color: "var(--text-subtle)" }}
                    >
                      <Trophy className="h-3 w-3" />
                      {ach.year}
                    </p>
                    <h3 className="mt-1 text-[15px] font-semibold">
                      {ach.rank} · {ach.event}{" "}
                      <span
                        className="font-normal"
                        style={{ color: "var(--text-subtle)" }}
                      >
                        — {ach.organizer}
                      </span>
                    </h3>
                    <p
                      className="mt-1 text-[13.5px] leading-relaxed"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {ach.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeSection>

          {/* CERTIFICATIONS */}
          <FadeSection id="certifications">
            <SectionTitle>Certifications</SectionTitle>
            <div
              className="divide-y rounded-lg border"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="flex flex-col justify-between gap-1.5 px-4 py-3.5 sm:flex-row sm:items-center sm:px-5"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div className="flex items-start gap-2.5">
                    <Award
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-75"
                      style={{ color: "var(--text-subtle)" }}
                    />
                    <div>
                      <p className="text-[13.5px] font-medium leading-snug">
                        {cert.title}
                        {cert.score && (
                          <span
                            className="ml-2 inline-block shrink-0 whitespace-nowrap rounded border px-1.5 py-0.5 text-[10.5px] font-normal"
                            style={{
                              borderColor: "var(--border)",
                              color: "var(--text)",
                            }}
                          >
                            {cert.score}
                          </span>
                        )}
                      </p>
                      <p
                        className="mt-0.5 text-xs"
                        style={{ color: "var(--text-subtle)" }}
                      >
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                  <span
                    className="shrink-0 pl-6 text-xs sm:pl-0"
                    style={{ color: "var(--text-subtle)" }}
                  >
                    {cert.date}
                  </span>
                </div>
              ))}
            </div>
          </FadeSection>

          {/* MINIMALIST FOOTER */}
          <footer
            className="mt-16 border-t pt-7 text-center"
            style={{ borderColor: "var(--border)" }}
          >
            <p className="text-xs" style={{ color: "var(--text-subtle)" }}>
              &copy; {new Date().getFullYear()} {PROFILE.name}
            </p>
            <p className="mt-1.5 text-xs" style={{ color: "var(--text-subtle)" }}>
              <a
                href={`mailto:${PROFILE.email}`}
                className="transition-colors hover:text-[var(--text)]"
              >
                {PROFILE.email}
              </a>
              <span className="mx-2 opacity-40">·</span>
              <a
                href={PROFILE.phoneHref}
                className="transition-colors hover:text-[var(--text)]"
              >
                {PROFILE.phone}
              </a>
            </p>
          </footer>
        </main>

        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <QuickContactFab
          open={quickContactOpen}
          setOpen={setQuickContactOpen}
        />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
