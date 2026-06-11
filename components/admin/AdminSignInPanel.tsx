"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, ShieldCheck } from "lucide-react";

import type { SchoolProfile } from "@/data/schools";
import { cn } from "@/lib/utils";

type MessageState = {
  tone: "success" | "error";
  text: string;
} | null;

type AdminSignInPanelProps = {
  school: SchoolProfile;
};

export default function AdminSignInPanel({ school }: AdminSignInPanelProps) {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<MessageState>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username: identifier,
          password
        })
      });

      const data = (await response.json().catch(() => null)) as
        | {
            error?: string;
          }
        | null;

      if (!response.ok) {
        throw new Error(data?.error || "Could not sign in.");
      }

      setPassword("");
      router.refresh();
    } catch (error) {
      setMessage({
        tone: "error",
        text: error instanceof Error ? error.message : "Could not sign in."
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="shell section-space">
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-panel sm:p-10">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--school-tint)] text-[var(--school-primary)]">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-slate-950">
          Sign in to manage {school.shortName}.
        </h2>
        <p className="mt-4 text-base leading-8 text-slate-600">
          Enter the authenticated admin email or username and password to open the secure St. Jacinta admin panel.
        </p>

        <form className="mt-8 grid gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-2">
            <span className="text-sm font-semibold text-slate-800">Email or Username</span>
            <input
              type="text"
              value={identifier}
              onChange={(event) => setIdentifier(event.target.value)}
              className="h-12 rounded-2xl border border-slate-200 px-4 text-slate-900 outline-none transition focus:border-[var(--school-primary)]"
              placeholder="Enter admin email or username"
              autoComplete="username"
              required
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-semibold text-slate-800">Password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="h-12 rounded-2xl border border-slate-200 px-4 text-slate-900 outline-none transition focus:border-[var(--school-primary)]"
              placeholder="Enter your password"
              autoComplete="current-password"
              required
            />
          </label>

          {message ? (
            <div
              className={cn(
                "rounded-2xl px-4 py-3 text-sm leading-7",
                message.tone === "error" ? "bg-rose-50 text-rose-700" : "bg-emerald-50 text-emerald-700"
              )}
            >
              {message.text}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--school-primary)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {isSubmitting ? "Signing In..." : "Sign In"}
          </button>
        </form>
      </div>
    </section>
  );
}
