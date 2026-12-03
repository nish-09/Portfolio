import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

const MIN = {
  name: 2,
  subject: 2,
  message: 10,
} as const;

const MAX = {
  name: 120,
  email: 254,
  company: 120,
  subject: 200,
  message: 4000,
} as const;

const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const ipHits = new Map<string, number[]>();

function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const cutoff = now - RATE_WINDOW_MS;
  const recent = (ipHits.get(ip) ?? []).filter((ts) => ts > cutoff);

  if (recent.length >= RATE_MAX_REQUESTS) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + RATE_WINDOW_MS - now) / 1000));
    ipHits.set(ip, recent);
    return { allowed: false, retryAfterSeconds };
  }

  recent.push(now);
  ipHits.set(ip, recent);

  if (ipHits.size > 500) {
    for (const [key, timestamps] of ipHits) {
      if (timestamps.every((ts) => ts <= cutoff)) {
        ipHits.delete(key);
      }
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

function sanitizeText(value: unknown, min: number, max: number): string | null {
  if (typeof value !== "string") return null;
  const cleaned = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
  if (cleaned.length < min || cleaned.length > max) return null;
  return cleaned;
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const rate = checkRateLimit(ip);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many messages sent. Please wait a few minutes and try again." },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        },
      );
    }

    let body: Record<string, unknown>;
    try {
      const parsed: unknown = await req.json();
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
      }
      body = parsed as Record<string, unknown>;
    } catch {
      return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    // Honeypot trap: bots fill hidden fields; return 200 silently without saving.
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Message sent successfully. I'll get back to you soon.",
      });
    }

    const name = sanitizeText(body.name, MIN.name, MAX.name);
    const email = sanitizeText(body.email, 5, MAX.email);
    const rawCompany = typeof body.company === "string" ? body.company : "";
    const company = sanitizeText(rawCompany, 0, MAX.company) ?? "";
    const subject = sanitizeText(body.subject, MIN.subject, MAX.subject);
    const message = sanitizeText(body.message, MIN.message, MAX.message);

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        {
          error:
            "Please complete all required fields (message must be at least 10 characters).",
        },
        { status: 400 },
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return NextResponse.json(
        { error: "Enter a valid email address." },
        { status: 400 },
      );
    }

    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("enquiries")
      .insert({
        user_id: null,
        name,
        email,
        company: company || null,
        subject,
        message,
        status: "new",
      })
      .select("id")
      .single();

    if (error) {
      console.error("Enquiry insert error:", error);
      return NextResponse.json(
        { error: "Could not save your enquiry. Check Supabase setup." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      ok: true,
      id: data.id,
      message: "Message sent successfully. I'll get back to you soon.",
    });
  } catch (err) {
    console.error("Enquiry API error:", err);
    const message =
      err instanceof Error && err.message.includes("SUPABASE")
        ? "Enquiry service is not configured on the server."
        : "Something went wrong. Please try again.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
