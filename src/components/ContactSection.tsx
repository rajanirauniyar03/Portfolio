"use client";

import { useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopy = async (value: string, type: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      if (type === "email") {
        setCopiedEmail(true);
        window.setTimeout(() => setCopiedEmail(false), 2200);
      } else {
        setCopiedPhone(true);
        window.setTimeout(() => setCopiedPhone(false), 2200);
      }
    } catch {
      window.location.href = type === "email" ? `mailto:${value}` : PROFILE.phoneHref;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and message before sending.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 px-5 pt-14 pb-10 sm:px-8 sm:pt-20 lg:pt-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          index="06"
          eyebrow="Get in Touch"
          title="Let&rsquo;s build something"
          accent="memorable."
          subtitle="Open to internships, full-stack web development collaborations, data analytics roles, and conversations with recruiters."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <Reveal className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="space-y-4">
              {/* Email Card */}
              <div className="card-surface rounded-2xl p-6 transition-colors hover:border-[var(--border-strong)]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p
                      className="font-mono text-[10px] tracking-[0.18em] uppercase"
                      style={{ color: "var(--text-subtle)" }}
                    >
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-2 block break-all text-base font-medium transition-colors hover:text-[var(--accent)] sm:text-lg"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <Mail
                    className="h-5 w-5 shrink-0"
                    style={{ color: "var(--accent)" }}
                  />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, "email")}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-[var(--border-strong)]"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      borderColor: "var(--border)",
                      color: "var(--text)",
                    }}
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copiedEmail ? "Copied" : "Copy Address"}
                  </button>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-[var(--border-strong)]"
                    style={{
                      borderColor: "var(--border)",
                      color: "var(--text-muted)",
                    }}
                  >
                    Open Mail App
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Phone Card */}
              <div className="card-surface rounded-2xl p-6 transition-colors hover:border-[var(--border-strong)]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p
                      className="font-mono text-[10px] tracking-[0.18em] uppercase"
                      style={{ color: "var(--text-subtle)" }}
                    >
                      Phone
                    </p>
                    <a
                      href={PROFILE.phoneHref}
                      className="mt-2 block font-mono text-base font-medium transition-colors hover:text-[var(--accent)] sm:text-lg"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                  <Phone
                    className="h-5 w-5 shrink-0"
                    style={{ color: "var(--accent)" }}
                  />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, "phone")}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-[var(--border-strong)]"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      borderColor: "var(--border)",
                      color: "var(--text)",
                    }}
                  >
                    {copiedPhone ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copiedPhone ? "Copied" : "Copy Number"}
                  </button>
                  <a
                    href={PROFILE.phoneHref}
                    className="inline-flex items-center gap-1 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-[var(--border-strong)]"
                    style={{
                      borderColor: "var(--border)",
                      color: "var(--text-muted)",
                    }}
                  >
                    Call Now
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            <p
              className="font-mono text-xs leading-relaxed"
              style={{ color: "var(--text-subtle)" }}
            >
              Based at Gujarat Technological University · B.E. Computer Engineering (2023–2027).
            </p>
          </Reveal>

          {/* Message Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="card-surface rounded-2xl p-6 sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-lg font-semibold tracking-tight">
                  Send a Message
                </h3>
                <span
                  className="font-mono text-[10px] tracking-[0.16em] uppercase"
                  style={{ color: "var(--accent)" }}
                >
                  Opens email draft
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider"
                    style={{ color: "var(--text-subtle)" }}
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (sent) setSent(false);
                    }}
                    placeholder="Alex Sharma"
                    className="w-full rounded-2xl border px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--border-strong)]"
                    style={{
                      backgroundColor: "var(--bg-elevated)",
                      borderColor: "var(--border)",
                      color: "var(--text)",
                    }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider"
                    style={{ color: "var(--text-subtle)" }}
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (sent) setSent(false);
                    }}
                    placeholder="alex@company.com"
                    className="w-full rounded-2xl border px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--border-strong)]"
                    style={{
                      backgroundColor: "var(--bg-elevated)",
                      borderColor: "var(--border)",
                      color: "var(--text)",
                    }}
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider"
                  style={{ color: "var(--text-subtle)" }}
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (sent) setSent(false);
                  }}
                  placeholder="Share details about an opportunity, project, or collaboration..."
                  className="w-full resize-none rounded-2xl border px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--border-strong)]"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border)",
                    color: "var(--text)",
                  }}
                />
              </div>

              {error && (
                <p role="alert" className="mt-3 text-xs text-rose-400">
                  {error}
                </p>
              )}

              {sent && (
                <p
                  role="status"
                  className="mt-3 flex items-center gap-1.5 text-xs text-emerald-400"
                >
                  <Check className="h-3.5 w-3.5" />
                  Your email client has been opened with a pre-filled draft to{" "}
                  {PROFILE.email}.
                </p>
              )}

              <button
                type="submit"
                className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-transform duration-200 hover:-translate-y-0.5 sm:w-auto"
                style={{
                  backgroundColor: "var(--cta-bg)",
                  color: "var(--cta-text)",
                }}
              >
                <Send className="h-4 w-4" />
                Compose &amp; Send Message
              </button>
            </form>
          </Reveal>
        </div>

        {/* Minimalist Footer */}
        <footer
          className="mt-20 flex flex-col items-center justify-between gap-5 border-t pt-8 pb-16 sm:flex-row sm:pr-16 sm:pb-6"
          style={{ borderColor: "var(--border)" }}
        >
          <p className="font-mono text-xs" style={{ color: "var(--text-subtle)" }}>
            &copy; {new Date().getFullYear()} {PROFILE.name}
          </p>

          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs transition-colors hover:text-[var(--text)]"
                style={{ color: "var(--text-subtle)" }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#hero"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-colors hover:border-[var(--border-strong)]"
            style={{
              borderColor: "var(--border)",
              color: "var(--text-muted)",
            }}
          >
            Top
            <ArrowUp className="h-3 w-3" />
          </a>
        </footer>
      </div>
    </section>
  );
}
