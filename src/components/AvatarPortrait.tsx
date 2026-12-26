"use client";

import { PROFILE } from "@/data/profile";

export function AvatarPortrait({
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <div
      className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-full border sm:h-16 sm:w-16 ${className}`}
      style={{
        borderColor: "var(--border-strong)",
        backgroundColor: "var(--surface)",
      }}
    >
      {PROFILE.photoUrl ? (
        <img
          src={PROFILE.photoUrl}
          alt={PROFILE.name}
          className="h-full w-full object-cover object-[52%_18%]"
        />
      ) : (
        <div
          className="flex h-full w-full items-center justify-center text-lg font-semibold tracking-tight select-none sm:text-xl"
          style={{ color: "var(--text)" }}
          aria-label={PROFILE.name}
        >
          {PROFILE.monogram}
        </div>
      )}
    </div>
  );
}
