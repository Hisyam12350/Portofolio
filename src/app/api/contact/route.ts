import { NextResponse } from "next/server";

type Locale = "id" | "en";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  company?: unknown; // honeypot
  lang?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 16 * 1024; // 16 KB cap
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 8;
const MAX_TRACKED_IPS = 1000;

const rateLimitStore = new Map<string, number[]>();

const MESSAGES: Record<
  Locale,
  {
    payloadTooLarge: string;
    rateLimited: string;
    invalidJson: string;
    invalidName: string;
    invalidEmail: string;
    invalidMessage: string;
    resendFailed: string;
    formspreeFailed: string;
    notConnected: string;
  }
> = {
  id: {
    payloadTooLarge: "Ukuran pesan terlalu besar (maksimal 16 KB).",
    rateLimited:
      "Terlalu banyak permintaan dalam waktu singkat. Silakan coba lagi beberapa menit lagi.",
    invalidJson: "Format payload JSON tidak valid.",
    invalidName: "Nama minimal 2 karakter dan maksimal 120 karakter.",
    invalidEmail: "Format alamat email tidak valid.",
    invalidMessage: "Pesan minimal 10 karakter dan maksimal 3000 karakter.",
    resendFailed: "Gagal meneruskan pesan ke layanan email. Silakan coba lagi.",
    formspreeFailed: "Gagal meneruskan pesan ke Formspree. Silakan coba lagi.",
    notConnected:
      "Form kontak belum terhubung ke layanan email. Silakan hubungi saya langsung melalui alamat email yang tertera di halaman ini.",
  },
  en: {
    payloadTooLarge: "Payload size is too large (16 KB maximum).",
    rateLimited:
      "Too many requests in a short period. Please try again in a few minutes.",
    invalidJson: "Invalid JSON payload format.",
    invalidName: "Name must be between 2 and 120 characters.",
    invalidEmail: "Please provide a valid email address.",
    invalidMessage: "Message must be between 10 and 3000 characters.",
    resendFailed:
      "Failed to forward message to the email service. Please try again.",
    formspreeFailed: "Failed to forward message to Formspree. Please try again.",
    notConnected:
      "The contact form is not connected to an email service yet. Please reach out using the email address listed on this page.",
  },
};

function resolveLocale(value: unknown): Locale {
  return value === "en" ? "en" : "id";
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "local";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  // Periodic pruning so in-memory store stays bounded
  if (rateLimitStore.size > MAX_TRACKED_IPS) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const recent = timestamps.filter((ts) => ts > windowStart);
      if (recent.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, recent);
      }
    }
  }

  const timestamps = (rateLimitStore.get(ip) ?? []).filter(
    (ts) => ts > windowStart
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000)
    );
    rateLimitStore.set(ip, timestamps);
    return { allowed: false, retryAfterSec };
  }

  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return { allowed: true, retryAfterSec: 0 };
}

export async function POST(request: Request) {
  // Reject oversized bodies before buffering them into memory.
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: MESSAGES.id.payloadTooLarge },
      { status: 413 }
    );
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json(
      { ok: false, error: MESSAGES.id.invalidJson },
      { status: 400 }
    );
  }

  // Before JSON.parse we can still infer the requested language from raw text.
  const earlyMsg = /"lang"\s*:\s*"en"/.test(rawText)
    ? MESSAGES.en
    : MESSAGES.id;

  if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: earlyMsg.payloadTooLarge },
      { status: 413 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      { ok: false, error: earlyMsg.invalidJson },
      { status: 400 }
    );
  }

  if (
    rawBody === null ||
    typeof rawBody !== "object" ||
    Array.isArray(rawBody)
  ) {
    return NextResponse.json(
      { ok: false, error: earlyMsg.invalidJson },
      { status: 400 }
    );
  }

  const body = rawBody as ContactPayload;
  const locale = resolveLocale(body.lang);
  const msg = MESSAGES[locale];

  // Honeypot anti-spam: silently accept bot submissions without forwarding
  if (typeof body.company === "string" && body.company.trim().length > 0) {
    return NextResponse.json({ ok: true, mode: "filtered" }, { status: 200 });
  }

  // Sanitize newlines out of name to prevent email header/subject injection
  const name =
    typeof body.name === "string"
      ? body.name.replace(/[\r\n]+/g, " ").trim()
      : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { ok: false, error: msg.invalidName },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email) || email.length > 200) {
    return NextResponse.json(
      { ok: false, error: msg.invalidEmail },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > 3000) {
    return NextResponse.json(
      { ok: false, error: msg.invalidMessage },
      { status: 400 }
    );
  }

  // Sliding-window rate limit, applied only after input is valid.
  const ip = getClientIp(request);
  const rateCheck = checkRateLimit(ip);
  if (!rateCheck.allowed) {
    return NextResponse.json(
      { ok: false, error: msg.rateLimited },
      {
        status: 429,
        headers: { "Retry-After": String(rateCheck.retryAfterSec) },
      }
    );
  }

  // Optional Production Forwarding 1: Resend API
  const resendApiKey = process.env.RESEND_API_KEY;
  const contactToEmail = process.env.CONTACT_TO_EMAIL;
  if (resendApiKey && contactToEmail) {
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Portofolio <onboarding@resend.dev>";

    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [contactToEmail],
          reply_to: email,
          subject: `[Portofolio] Pesan baru dari ${name}`,
          text: `Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`,
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          { ok: false, error: msg.resendFailed },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, mode: "resend" }, { status: 200 });
    } catch (err) {
      console.error("[POST /api/contact] Resend network error:", err);
      return NextResponse.json(
        { ok: false, error: msg.resendFailed },
        { status: 502 }
      );
    }
  }

  // Optional Production Forwarding 2: Formspree Endpoint
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
  if (formspreeEndpoint) {
    try {
      const formRes = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _replyto: email,
          _gotcha: "",
          _subject: `[Portofolio] Pesan baru dari ${name}`,
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (!formRes.ok) {
        return NextResponse.json(
          { ok: false, error: msg.formspreeFailed },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, mode: "formspree" }, { status: 200 });
    } catch (err) {
      console.error("[POST /api/contact] Formspree network error:", err);
      return NextResponse.json(
        { ok: false, error: msg.formspreeFailed },
        { status: 502 }
      );
    }
  }

  // No provider configured: never report success for a message nobody receives.
  console.warn(
    "[POST /api/contact] No email provider configured; message not delivered"
  );
  return NextResponse.json(
    { ok: false, error: msg.notConnected, mode: "local" },
    { status: 503 }
  );
}
