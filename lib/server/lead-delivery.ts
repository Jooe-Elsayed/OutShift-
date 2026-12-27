import { createHmac } from "node:crypto";
import type { ContactPayload } from "@/lib/validation/contact";

export type DeliveryResult =
  | { status: "delivered" }
  | { status: "not_configured" }
  | { status: "failed"; reason: string };

export type LeadEnvelope = {
  event: "outshift.consultation_request";
  submittedAt: string;
  source: { site: string; path: string; userAgent: string | null };
  lead: ContactPayload;
};

export function signPayload(secret: string, timestamp: string, body: string) {
  return createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
}

/**
 * Forwards a validated lead to the configured n8n webhook.
 * The webhook URL and secret are read server-side only and never sent to the browser.
 */
export async function deliverLead(envelope: LeadEnvelope): Promise<DeliveryResult> {
  const url = process.env.N8N_WEBHOOK_URL?.trim();
  if (!url) return { status: "not_configured" };

  let target: URL;
  try {
    target = new URL(url);
    if (target.protocol !== "https:" && process.env.NODE_ENV === "production") {
      return { status: "failed", reason: "Webhook URL must use HTTPS in production." };
    }
  } catch {
    return { status: "failed", reason: "N8N_WEBHOOK_URL is not a valid URL." };
  }

  const body = JSON.stringify(envelope);
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "User-Agent": "OUTSHIFT-Website/1.0",
  };
  const secret = process.env.N8N_WEBHOOK_SECRET?.trim();
  if (secret) {
    const timestamp = Math.floor(Date.now() / 1000).toString();
    headers["X-Outshift-Timestamp"] = timestamp;
    headers["X-Outshift-Signature"] = signPayload(secret, timestamp, body);
  }

  try {
    const response = await fetch(target, {
      method: "POST",
      headers,
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) return { status: "failed", reason: `Webhook responded with HTTP ${response.status}` };
    return { status: "delivered" };
  } catch (error) {
    const reason = error instanceof Error ? error.message : "Unknown network error";
    return { status: "failed", reason };
  }
}
