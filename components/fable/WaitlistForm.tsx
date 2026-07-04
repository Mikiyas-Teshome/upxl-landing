"use client";

import { useState, type ReactNode } from "react";

import { useWaitlist, getUtmParams } from "@/components/waitlist/WaitlistProvider";
import type { WaitlistSource } from "@/lib/waitlist/options";

type WaitlistFormProps = {
  id?: string;
  buttonLabel?: string;
  note?: ReactNode;
  source?: WaitlistSource;
};

export function WaitlistForm({
  id,
  buttonLabel = "Get early access",
  note,
  source = "hero",
}: WaitlistFormProps) {
  const { openProfileModal } = useWaitlist();
  const [shaking, setShaking] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const input = form.querySelector<HTMLInputElement>('input[type="email"]');
    const honeypot = form.querySelector<HTMLInputElement>('input[name="website"]');
    const email = input?.value.trim() ?? "";
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!valid) {
      setShaking(true);
      setTimeout(() => setShaking(false), 400);
      input?.focus();
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          source,
          website: honeypot?.value ?? "",
          ...getUtmParams(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "Failed to join waitlist.");
      }

      setSuccess(true);
      if (data.profileToken) {
        setTimeout(() => openProfileModal(data.profileToken), 600);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="fable-waitlist" id={id}>
        <div className="fable-wl-success show" role="status">
          <span className="check">
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M4 12.5l5.5 5.5L20 6.5" />
            </svg>
          </span>
          You&apos;re on the list. Watch your inbox.
        </div>
        {note && <p className="fable-wl-note">{note}</p>}
      </div>
    );
  }

  return (
    <div className="fable-waitlist" id={id}>
      <form
        className={`fable-wl-form${shaking ? " shake" : ""}`}
        onSubmit={handleSubmit}
        noValidate
      >
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="fable-hp" aria-hidden />
        <input
          type="email"
          name="email"
          placeholder="you@email.com"
          autoComplete="email"
          required
          aria-label="Email address"
        />
        <button type="submit" className="fable-btn" disabled={submitting}>
          {submitting ? "Joining…" : buttonLabel}
        </button>
      </form>
      {error && <p className="fable-modal-error">{error}</p>}
      {note && <p className="fable-wl-note">{note}</p>}
    </div>
  );
}
