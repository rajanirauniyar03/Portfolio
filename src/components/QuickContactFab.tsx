"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, MessageSquare, Send, X } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function QuickContactFab({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
}) {
  const [senderEmail, setSenderEmail] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [drafted, setDrafted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  const handleQuickSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderEmail.trim() || !note.trim()) {
      setError("Please add your email and a short message.");
      return;
    }
    setError(null);
    const subject = encodeURIComponent("Portfolio Inquiry");
    const body = encodeURIComponent(`From: ${senderEmail.trim()}\n\n${note.trim()}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setDrafted(true);
  };

  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="w-[min(320px,calc(100vw-2.5rem))] rounded-xl border p-5 shadow-2xl"
            style={{
              backgroundColor: "var(--popover-bg)",
              borderColor: "var(--border)",
            }}
            role="dialog"
            aria-label="Get in Touch"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-[15px] font-semibold">
                  Get in Touch <span aria-hidden="true">👋</span>
                </h3>
                <p
                  className="mt-0.5 text-xs"
                  style={{ color: "var(--text-subtle)" }}
                >
                  Drop your message — opens a draft to {PROFILE.email}.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close contact card"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border transition-colors"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-muted)",
                }}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <form onSubmit={handleQuickSend} className="mt-4 space-y-2.5">
              <input
                type="email"
                placeholder="Your email"
                value={senderEmail}
                onChange={(e) => {
                  setSenderEmail(e.target.value);
                  if (drafted) setDrafted(false);
                }}
                aria-label="Your email"
                className="w-full rounded-lg border px-3 py-2 text-[13px] outline-none transition-colors focus:border-[var(--border-strong)]"
                style={{
                  backgroundColor: "var(--bg)",
                  borderColor: "var(--border)",
                  color: "var(--text)",
                }}
              />
              <textarea
                rows={3}
                placeholder="Your message..."
                value={note}
                onChange={(e) => {
                  setNote(e.target.value);
                  if (drafted) setDrafted(false);
                }}
                aria-label="Your message"
                className="w-full resize-none rounded-lg border px-3 py-2 text-[13px] outline-none transition-colors focus:border-[var(--border-strong)]"
                style={{
                  backgroundColor: "var(--bg)",
                  borderColor: "var(--border)",
                  color: "var(--text)",
                }}
              />

              {error && <p className="text-[11px] text-red-400">{error}</p>}
              {drafted && (
                <p className="flex items-center gap-1 text-[11px] text-emerald-400">
                  <Check className="h-3 w-3" /> Email draft opened.
                </p>
              )}

              <button
                type="submit"
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg py-2.5 text-[13px] font-medium transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: "var(--cta-bg)",
                  color: "var(--cta-text)",
                }}
              >
                <Send className="h-3.5 w-3.5" />
                Send Message
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close contact" : "Get in touch"}
        aria-expanded={open}
        className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full shadow-xl transition-transform duration-150 hover:scale-105 active:scale-95"
        style={{
          backgroundColor: "var(--cta-bg)",
          color: "var(--cta-text)",
        }}
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <MessageSquare className="h-5 w-5" />
        )}
      </button>
    </div>
  );
}
