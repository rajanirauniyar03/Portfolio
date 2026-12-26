"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import React from "react";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] origin-left"
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, rgba(196,181,253,0.45) 0%, var(--accent) 100%)",
      }}
    />
  );
}

export function Reveal({
  children,
  delay = 0,
  className = "",
  y = 14,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.42,
        delay: Math.min(delay, 0.16),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  subtitle,
}: {
  index: string;
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle?: string;
}) {
  return (
    <Reveal className="mb-8 sm:mb-11">
      <div className="mb-2.5 flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] uppercase sm:text-[11px]">
        <span style={{ color: "var(--accent)" }}>{index}</span>
        <span
          className="h-px w-7"
          style={{ backgroundColor: "var(--border-strong)" }}
          aria-hidden="true"
        />
        <span style={{ color: "var(--text-subtle)" }}>{eyebrow}</span>
      </div>
      <div className="flex flex-col gap-2.5 md:flex-row md:items-end md:justify-between">
        <h2 className="text-[1.75rem] font-medium tracking-tight sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]">
          {title}{" "}
          {accent && (
            <span
              className="font-serif text-[1.18em] italic font-normal"
              style={{ color: "var(--accent)" }}
            >
              {accent}
            </span>
          )}
          <span
            className="ml-2 font-mono text-base font-normal opacity-30 sm:text-lg"
            aria-hidden="true"
          >
            #
          </span>
        </h2>
        {subtitle && (
          <p
            className="max-w-md text-[13.5px] leading-relaxed sm:text-[14.5px]"
            style={{ color: "var(--text-muted)" }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </Reveal>
  );
}
