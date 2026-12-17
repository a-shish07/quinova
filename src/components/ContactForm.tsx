"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { trackEvent } from "@/lib/analytics";
import {
  SITE_EMAIL,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_HREF,
  SITE_WHATSAPP_URL,
  serviceOptions,
} from "@/lib/site-data";

interface ContactFormProps {
  defaultService?: string;
  compact?: boolean;
  onSubmitted?: () => void;
}

interface SubmitResult {
  referenceId: string;
  deliveredVia: "email" | "webhook" | "recorded";
  autoReplySent: boolean;
  name: string;
  email: string;
  service: string;
  brief: string;
}

export default function ContactForm({
  defaultService = "",
  compact = false,
  onSubmitted,
}: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<string>(
    defaultService || serviceOptions[0],
  );
  const [brief, setBrief] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<SubmitResult | null>(null);

  useEffect(() => {
    if (defaultService) {
      setService(defaultService);
    }
  }, [defaultService]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedBrief = brief.trim();

    if (trimmedName.length < 2) {
      setError("Please enter your name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (trimmedBrief.length < 10) {
      setError("Please share at least 10 characters about your project.");
      return;
    }

    setSubmitting(true);
    try {
      try {
        localStorage.setItem(
          "quinova-project-inquiry",
          JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            phone: trimmedPhone,
            service,
            brief: trimmedBrief,
            createdAt: new Date().toISOString(),
          }),
        );
      } catch {
        // Ignore storage quota errors in restricted browsing contexts
      }

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          service,
          brief: trimmedBrief,
          website,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        referenceId?: string;
        deliveredVia?: "email" | "webhook" | "recorded";
        autoReplySent?: boolean;
      };

      if (!res.ok || !data.ok) {
        setError(
          data.error ||
            `Could not submit right now. Please email ${SITE_EMAIL} or call ${SITE_PHONE_DISPLAY}.`,
        );
        return;
      }

      trackEvent("contact_form_submit", { service });

      setResult({
        referenceId: data.referenceId || "QN-BRIEF",
        deliveredVia: data.deliveredVia || "recorded",
        autoReplySent: Boolean(data.autoReplySent),
        name: trimmedName,
        email: trimmedEmail,
        service,
        brief: trimmedBrief,
      });
      onSubmitted?.();
    } catch {
      setError(
        `Network error while submitting. Your draft is saved locally—please email ${SITE_EMAIL} or message us on WhatsApp.`,
      );
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setResult(null);
    setError("");
    setName("");
    setEmail("");
    setPhone("");
    setBrief("");
  }

  if (result) {
    const mailtoHref = `mailto:${SITE_EMAIL}?subject=${encodeURIComponent(
      `[${result.referenceId}] Project Inquiry: ${result.service}`,
    )}&body=${encodeURIComponent(
      `Hi Quinova IT Solutions,\n\nName: ${result.name}\nEmail: ${result.email}\nCapability: ${result.service}\nReference: ${result.referenceId}\n\nProject brief:\n${result.brief}`,
    )}`;

    return (
      <div
        role="status"
        aria-live="polite"
        className={
          compact
            ? "rounded-xl border border-[#d9d0e5] bg-[#efeaf5] p-6"
            : "mt-10 max-w-3xl rounded-xl border border-[#d9d0e5] bg-[#efeaf5] p-6"
        }
      >
        <p className="text-xs uppercase tracking-wider text-[#6b49a3]">
          Brief received · {result.referenceId}
        </p>
        <h3 className="mt-2 text-xl font-medium text-[#25242a]">
          Thanks, {result.name}. We’ve got your brief.
        </h3>
        <p className="mt-2 text-sm leading-6 text-[#655c70]">
          {result.deliveredVia === "email" || result.deliveredVia === "webhook"
            ? `Your inquiry for ${result.service} has been delivered to our team${
                result.autoReplySent
                  ? `, and a confirmation email was sent to ${result.email}.`
                  : "."
              }`
            : `Your inquiry for ${result.service} has been validated and saved (Ref: ${result.referenceId}). For immediate assistance, message us on WhatsApp or open your email client below.`}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={SITE_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { location: "form_success" })}
            className="inline-flex min-h-11 items-center rounded-full bg-[#7952d8] px-5 text-sm text-white transition-colors hover:bg-[#6039b9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
          >
            Chat on WhatsApp ↗
          </a>
          <a
            href={mailtoHref}
            onClick={() => trackEvent("email_click", { location: "form_success" })}
            className="inline-flex min-h-11 items-center rounded-full border border-[#bfb3cf] px-5 text-sm text-[#513a75] transition-colors hover:bg-[#e5dcf0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
          >
            Email {SITE_EMAIL} ↗
          </a>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex min-h-11 items-center rounded-full border border-[#bfb3cf] px-5 text-sm text-[#513a75] transition-colors hover:bg-[#e5dcf0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
          >
            Send another brief
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={
        compact
          ? "rounded-xl border border-[#d9d0e5] bg-[#efeaf5] p-6"
          : "mt-10 max-w-3xl rounded-xl border border-[#d9d0e5] bg-[#efeaf5] p-6"
      }
    >
      <h3 className="mb-5 text-xl font-medium text-[#25242a]">
        A little about your big idea.
      </h3>

      {/* Honeypot field for spam protection */}
      <div className="sr-only" aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm text-[#25242a]">
          Your name
          <input
            required
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Morgan"
            className="mt-2 min-h-11 w-full rounded border border-[#bfb3cf] bg-[#faf8fc] px-3 text-[#25242a] placeholder:text-[#70657d] focus-visible:outline-violet-600"
          />
        </label>

        <label className="text-sm text-[#25242a]">
          Email address
          <input
            required
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="mt-2 min-h-11 w-full rounded border border-[#bfb3cf] bg-[#faf8fc] px-3 text-[#25242a] placeholder:text-[#70657d] focus-visible:outline-violet-600"
          />
        </label>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className="text-sm text-[#25242a]">
          Phone / WhatsApp (optional)
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="mt-2 min-h-11 w-full rounded border border-[#bfb3cf] bg-[#faf8fc] px-3 text-[#25242a] placeholder:text-[#70657d] focus-visible:outline-violet-600"
          />
        </label>

        <label className="text-sm text-[#25242a]">
          What are we building?
          <select
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-2 min-h-11 w-full rounded border border-[#bfb3cf] bg-[#faf8fc] px-3 text-[#25242a] focus-visible:outline-violet-600"
          >
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-5 block text-sm text-[#25242a]">
        What are you imagining?
        <textarea
          required
          name="brief"
          rows={3}
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          placeholder="Tell us about your goals, timeline, or product vision..."
          className="mt-2 w-full rounded border border-[#bfb3cf] bg-[#faf8fc] p-3 text-[#25242a] placeholder:text-[#70657d] focus-visible:outline-violet-600"
        />
      </label>

      <p className="mt-3 text-xs leading-5 text-[#5a5066]">
        By submitting, you agree to our{" "}
        <Link
          href="/privacy"
          className="font-medium text-[#513a75] underline underline-offset-2"
        >
          Privacy Policy
        </Link>{" "}
        and consent to Quinova IT Solutions contacting you regarding your
        inquiry.
      </p>

      {error && (
        <p role="alert" className="mt-3 text-sm font-medium text-[#9f234b]">
          {error}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <button
          disabled={submitting}
          className="min-h-11 rounded-full bg-[#7952d8] px-6 text-sm text-white transition-colors hover:bg-[#6039b9] disabled:opacity-60 focus-visible:ring-2 focus-visible:ring-violet-600"
          type="submit"
        >
          {submitting ? "Sending brief..." : "Send project brief ↗"}
        </button>
        <div className="flex flex-wrap items-center gap-4 text-xs text-[#5a5066]">
          <a
            href={SITE_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { location: "contact_form" })}
            className="underline decoration-[#bfb3cf] underline-offset-4 hover:text-[#513a75]"
          >
            WhatsApp
          </a>
          <a
            href={SITE_PHONE_HREF}
            onClick={() => trackEvent("phone_click", { location: "contact_form" })}
            className="underline decoration-[#bfb3cf] underline-offset-4 hover:text-[#513a75]"
          >
            {SITE_PHONE_DISPLAY}
          </a>
          <a
            href={`mailto:${SITE_EMAIL}`}
            onClick={() => trackEvent("email_click", { location: "contact_form" })}
            className="underline decoration-[#bfb3cf] underline-offset-4 hover:text-[#513a75]"
          >
            {SITE_EMAIL}
          </a>
        </div>
      </div>
    </form>
  );
}
