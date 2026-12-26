"use client";

import { Activity, CheckCircle2, ClipboardList, Shield, Stethoscope, Users } from "lucide-react";
import type { ProjectItem } from "@/data/profile";

export function ProjectVisualPreview({ id }: { id: ProjectItem["id"] }) {
  if (id === "medibook") {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border p-4"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border)",
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className="flex h-6 w-6 items-center justify-center rounded-lg border"
              style={{
                backgroundColor: "var(--accent-soft)",
                borderColor: "var(--accent-border)",
                color: "var(--accent)",
              }}
            >
              <Stethoscope className="h-3.5 w-3.5" />
            </span>
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--accent)" }}>
              MediBook Interface
            </span>
          </div>
          <span
            className="rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase"
            style={{
              borderColor: "var(--accent-border)",
              color: "var(--text-subtle)",
            }}
          >
            Firestore
          </span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {["Patient", "Doctor", "Admin"].map((role, i) => (
            <div
              key={role}
              className="rounded-xl border px-2.5 py-2 text-center font-mono text-[10px]"
              style={{
                backgroundColor: i === 1 ? "var(--accent-soft)" : "var(--bg-elevated)",
                borderColor: i === 1 ? "var(--border-strong)" : "var(--border)",
                color: i === 1 ? "var(--text)" : "var(--text-muted)",
              }}
            >
              {role}
            </div>
          ))}
        </div>

        <div className="mt-3 space-y-2">
          <div
            className="flex items-center justify-between rounded-xl border px-3 py-2"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border)",
            }}
          >
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
              <span className="text-[11px] font-medium">Doctor Discovery</span>
            </div>
            <span className="font-mono text-[9px]" style={{ color: "var(--text-subtle)" }}>
              ACTIVE
            </span>
          </div>
          <div
            className="flex items-center justify-between rounded-xl border px-3 py-2"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border)",
            }}
          >
            <div className="flex items-center gap-2">
              <Activity className="h-3 w-3" style={{ color: "var(--accent)" }} />
              <span className="text-[11px] font-medium">Role-Based Auth</span>
            </div>
            <span className="font-mono text-[9px]" style={{ color: "var(--accent)" }}>
              3 ROLES
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (id === "campus-portal") {
    const stages = ["Submit", "Track", "Review", "Resolve"];
    return (
      <div
        className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border p-4"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border)",
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className="flex h-6 w-6 items-center justify-center rounded-lg border"
              style={{
                backgroundColor: "var(--accent-soft)",
                borderColor: "var(--accent-border)",
                color: "var(--accent)",
              }}
            >
              <ClipboardList className="h-3.5 w-3.5" />
            </span>
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--accent)" }}>
              REST Workflow Engine
            </span>
          </div>
          <span
            className="rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase"
            style={{
              borderColor: "var(--accent-border)",
              color: "var(--text-subtle)",
            }}
          >
            MERN API
          </span>
        </div>

        {/* 4-Stage Grievance Pipeline */}
        <div className="my-4 flex items-center justify-between gap-1">
          {stages.map((stage, i) => (
            <div key={stage} className="flex flex-1 flex-col items-center gap-1.5">
              <div className="flex w-full items-center">
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[9px]"
                  style={{
                    backgroundColor: i < 3 ? "var(--accent-soft)" : "var(--bg-elevated)",
                    borderColor: i < 3 ? "var(--border-strong)" : "var(--border)",
                    color: i < 3 ? "var(--accent)" : "var(--text-subtle)",
                  }}
                >
                  {i === 3 ? <CheckCircle2 className="h-3 w-3" /> : i + 1}
                </span>
                {i < stages.length - 1 && (
                  <span
                    className="h-px flex-1"
                    style={{ backgroundColor: "var(--border-strong)" }}
                  />
                )}
              </div>
              <span className="self-start font-mono text-[9px]" style={{ color: "var(--text-muted)" }}>
                {stage}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {["Students", "Admin", "Staff"].map((grp) => (
            <div
              key={grp}
              className="rounded-xl border px-2 py-1.5 text-center font-mono text-[9.5px]"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--border)",
                color: "var(--text-muted)",
              }}
            >
              {grp}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border p-4"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className="flex h-6 w-6 items-center justify-center rounded-lg border"
            style={{
              backgroundColor: "var(--accent-soft)",
              borderColor: "var(--accent-border)",
              color: "var(--accent)",
            }}
          >
            <Shield className="h-3.5 w-3.5" />
          </span>
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--accent)" }}>
            RBAC Control Console
          </span>
        </div>
        <span
          className="rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase"
          style={{
            borderColor: "var(--accent-border)",
            color: "var(--text-subtle)",
          }}
        >
          PHP · MySQL
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          { label: "Inmates", sub: "Records" },
          { label: "Staff", sub: "Schedules" },
          { label: "Visitors", sub: "Requests" },
        ].map((area) => (
          <div
            key={area.label}
            className="rounded-xl border p-2.5"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border)",
            }}
          >
            <Users className="mb-1.5 h-3 w-3" style={{ color: "var(--accent)" }} />
            <p className="text-[11px] font-medium leading-tight">{area.label}</p>
            <p className="mt-0.5 font-mono text-[9px]" style={{ color: "var(--text-subtle)" }}>
              {area.sub}
            </p>
          </div>
        ))}
      </div>

      <div
        className="mt-3 flex items-center justify-between rounded-xl border px-3 py-2 font-mono text-[9.5px]"
        style={{
          backgroundColor: "var(--bg-elevated)",
          borderColor: "var(--border)",
          color: "var(--text-muted)",
        }}
      >
        <span>Scheduling · Activity · Comms</span>
        <span style={{ color: "var(--accent)" }}>+3 MODULES</span>
      </div>
    </div>
  );
}
