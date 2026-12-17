import { NextRequest, NextResponse } from "next/server";
import { SITE_EMAIL } from "@/lib/site-data";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  // Keep map bounded in long-lived instances
  if (ipHits.size > 1000) {
    const firstKey = ipHits.keys().next().value;
    if (firstKey) ipHits.delete(firstKey);
  }
  return false;
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, maxLen);
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many submissions. Please wait a few minutes or email solutions@quinova.tech directly.",
      },
      { status: 429, headers: { "Cache-Control": "no-store" } },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  // Honeypot check: silently accept bots without processing
  const honeypot = sanitizeText(body.website, 200);
  if (honeypot) {
    return NextResponse.json(
      { ok: true, deliveredVia: "recorded", referenceId: "QN-0000" },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  const name = sanitizeText(body.name, 100);
  const email = sanitizeText(body.email, 160).toLowerCase();
  const service = sanitizeText(body.service, 80) || "General inquiry";
  const brief =
    typeof body.brief === "string"
      ? body.brief.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, 3000)
      : "";

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name (at least 2 characters)." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (brief.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Please share at least 10 characters about your project." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const referenceId = `QN-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const payload = {
    referenceId,
    name,
    email,
    service,
    brief,
    submittedAt: new Date().toISOString(),
  };

  let deliveredVia: "email" | "webhook" | "recorded" = "recorded";

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const toEmail = process.env.CONTACT_TO_EMAIL || SITE_EMAIL;
      const fromEmail =
        process.env.CONTACT_FROM_EMAIL || "Quinova Portfolio <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[${referenceId}] New Quinova Project Brief — ${service}`,
          text: `Reference: ${referenceId}\nName: ${name}\nEmail: ${email}\nCapability: ${service}\n\nBrief:\n${brief}`,
        }),
        signal: AbortSignal.timeout(5000),
      });
      if (res.ok) {
        deliveredVia = "email";
      }
    } catch {
      // Fall back to recorded status if external mail transport is unreachable
    }
  } else if (process.env.CONTACT_WEBHOOK_URL) {
    try {
      const res = await fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(5000),
      });
      if (res.ok) {
        deliveredVia = "webhook";
      }
    } catch {
      // Fall back to recorded status
    }
  }

  return NextResponse.json(
    { ok: true, deliveredVia, referenceId },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
