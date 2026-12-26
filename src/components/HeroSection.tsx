"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Phone,
} from "lucide-react";
import { useState } from "react";
import { PROFILE } from "@/data/profile";
import { AvatarPortrait } from "./AvatarPortrait";

const HeroOrbCanvas = dynamic(
  () => import("./HeroOrbCanvas").then((mod) => mod.HeroOrbCanvas),
  { ssr: false }
);

export function HeroSection({
  onOpenResume,
  onOpenQuickContact,
}: {
  onOpenResume: () => void;
  onOpenQuickContact: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="hero"
      className="relative flex flex-col justify-center px-5 pt-24 pb-14 sm:px-8 sm:pt-28 sm:pb-20 lg:min-h-[92vh] lg:pt-24"
    >
      <div className="mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Identity Column — First on mobile for instant impact */}
        <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
          {/* Mobile & Tablet Portrait framed with delicate celestial halo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-8 flex items-center justify-center sm:mb-9 lg:hidden"
          >
            <div className="pointer-events-none absolute h-32 w-32 rounded-full border opacity-30 sm:h-36 sm:w-36" style={{ borderColor: "var(--accent)" }} />
            <div className="pointer-events-none absolute h-40 w-40 rounded-full border opacity-15 sm:h-44 sm:w-44" style={{ borderColor: "var(--border-strong)" }} />
            <AvatarPortrait size="md" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[10px] tracking-[0.16em] uppercase sm:text-[11px]"
            style={{
              backgroundColor: "var(--accent-soft)",
              borderColor: "var(--accent-border)",
              color: "var(--accent)",
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: "var(--accent)" }}
            />
            B.E. Computer Engineering · GTU &rsquo;27
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.85rem] lg:leading-[1.06]"
            style={{ color: "var(--text)" }}
          >
            {PROFILE.name}
            <span
              className="animate-caret ml-1 inline-block font-light"
              style={{ color: "var(--accent)" }}
              aria-hidden="true"
            >
              |
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-serif text-xl italic leading-snug sm:text-2xl lg:text-[1.95rem]"
            style={{ color: "var(--accent)" }}
          >
            Web systems, structured data &amp; quiet precision.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-lg text-[14.5px] leading-relaxed sm:text-[15.5px]"
            style={{ color: "var(--text-muted)" }}
          >
            Computer Engineering undergraduate at Gujarat Technological University
            (<strong className="font-semibold" style={{ color: "var(--text)" }}>8.65/10 CGPA</strong>)
            building role-based web applications, analytics workflows, and smooth
            real-world operations.
          </motion.p>

          {/* Clean High-Contrast CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 grid w-full max-w-sm grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:w-auto sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-3 lg:justify-start"
          >
            <button
              type="button"
              onClick={onOpenQuickContact}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-medium whitespace-nowrap transition-transform duration-200 hover:-translate-y-0.5 sm:px-6 sm:py-3 sm:text-sm"
              style={{
                backgroundColor: "var(--cta-bg)",
                color: "var(--cta-text)",
              }}
            >
              <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              Get in Touch
            </button>

            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border px-4 py-2.5 text-[13px] font-medium whitespace-nowrap transition-colors hover:border-[var(--border-strong)] sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--border)",
                color: "var(--text)",
              }}
            >
              View Projects
              <ArrowDownRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" style={{ color: "var(--accent)" }} />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="hidden cursor-pointer items-center justify-center gap-1 rounded-full px-3 py-2 text-sm transition-colors hover:text-[var(--text)] sm:inline-flex"
              style={{ color: "var(--text-muted)" }}
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
            </button>
          </motion.div>

          {/* Direct Contact Line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t pt-5 font-mono text-[11px] sm:text-xs lg:justify-start"
            style={{
              borderColor: "var(--border-subtle)",
              color: "var(--text-subtle)",
            }}
          >
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[var(--text)]"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{copied ? "Copied email" : PROFILE.email}</span>
            </button>

            <a
              href={PROFILE.phoneHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text)]"
            >
              <Phone className="h-3.5 w-3.5" />
              {PROFILE.phone}
            </a>

            {PROFILE.githubUrl && (
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[var(--text)]"
              >
                GitHub <ArrowUpRight className="h-3 w-3" />
              </a>
            )}

            {PROFILE.linkedinUrl && (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[var(--text)]"
              >
                LinkedIn <ArrowUpRight className="h-3 w-3" />
              </a>
            )}
          </motion.div>
        </div>

        {/* Desktop Editorial Portrait + Minimal 3D Celestial Orbital Rings */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden h-[440px] items-center justify-center lg:col-span-5 lg:flex"
        >
          <HeroOrbCanvas />
          <div className="relative z-10 flex flex-col items-center">
            <AvatarPortrait size="lg" />
          </div>
        </motion.div>
      </div>

      {/* Crisp 2×2 Mobile / 4-col Desktop Snapshot Stats */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mt-9 grid w-full max-w-5xl grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-4 sm:gap-4"
      >
        {PROFILE.snapshotStats.map((stat, idx) => (
          <div
            key={stat.label}
            className="card-surface rounded-2xl px-4 py-4 sm:px-5 sm:py-5"
          >
            <p
              className="font-mono text-[10px] tracking-[0.14em] uppercase"
              style={{ color: "var(--text-subtle)" }}
            >
              0{idx + 1}
            </p>
            <p className="mt-1.5 text-xl font-semibold tracking-tight sm:text-2xl">
              {stat.value}
            </p>
            <p
              className="mt-0.5 text-xs"
              style={{ color: "var(--text-muted)" }}
            >
              {stat.label}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
