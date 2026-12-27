import { NextResponse, type NextRequest } from "next/server";
import { siteConfig } from "@/config/site";
import { deliverLead } from "@/lib/server/lead-delivery";
import { rateLimit } from "@/lib/server/rate-limit";
import { contactSchema, HONEYPOT_FIELD, type ContactApiResponse, type ContactFormValues } from "@/lib/validation/contact";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16_000;

function json(body: ContactApiResponse, status: number, headers?: HeadersInit) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function clientKey(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip") || "unknown";
}

function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return true; // Non-browser clients (curl, server tests) send no Origin.
  try {
    const originHost = new URL(origin).host;
    const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
    return originHost === host || originHost === new URL(siteConfig.url).host;
  } catch {
    return false;
  }
}

const fallbackContact = siteConfig.contact.email ? ` Please email us directly at ${siteConfig.contact.email}.` : "";

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return json({ ok: false, code: "bad_request", message: "Request origin not allowed." }, 403);
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ ok: false, code: "bad_request", message: "Unsupported content type." }, 415);
  }

  const limit = await rateLimit(clientKey(request));
  if (!limit.allowed) {
    return json(
      {
        ok: false,
        code: "rate_limited",
        message: "Too many submissions from this connection. Please wait a few minutes and try again.",
      },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  let raw: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) {
      return json({ ok: false, code: "bad_request", message: "Submission is too large." }, 413);
    }
    raw = JSON.parse(text);
  } catch {
    return json({ ok: false, code: "bad_request", message: "Invalid request body." }, 400);
  }

  if (!raw || typeof raw !== "object") {
    return json({ ok: false, code: "bad_request", message: "Invalid request body." }, 400);
  }

  // Honeypot: bots fill every field. Respond neutrally and do not forward.
  const honeypot = (raw as Record<string, unknown>)[HONEYPOT_FIELD];
  if (typeof honeypot === "string" && honeypot.trim().length > 0) {
    return json({ ok: true, message: "Thank you." }, 200);
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof ContactFormValues, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ContactFormValues | undefined;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return json(
      { ok: false, code: "validation", message: "Please review the highlighted fields.", fieldErrors },
      422,
    );
  }

  const result = await deliverLead({
    event: "outshift.consultation_request",
    submittedAt: new Date().toISOString(),
    source: {
      site: siteConfig.url,
      path: request.headers.get("referer") ?? "/",
      userAgent: request.headers.get("user-agent"),
    },
    lead: parsed.data,
  });

  if (result.status === "not_configured") {
    console.error("[contact] N8N_WEBHOOK_URL is not configured — lead was NOT delivered.");
    return json(
      {
        ok: false,
        code: "not_configured",
        message: `Our enquiry system is temporarily unavailable, so your message was not sent.${fallbackContact}`,
      },
      503,
    );
  }

  if (result.status === "failed") {
    console.error("[contact] Lead delivery failed:", result.reason);
    return json(
      {
        ok: false,
        code: "delivery_failed",
        message: `We couldn't deliver your message right now. Please try again in a moment.${fallbackContact}`,
      },
      502,
    );
  }

  return json({ ok: true, message: "Thank you — your enquiry has been received. We'll be in touch shortly." }, 200);
}

export function GET() {
  return json({ ok: false, code: "bad_request", message: "Method not allowed." }, 405, { Allow: "POST" });
}
