import { beforeEach, describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/validation/contact";
import { __resetMemoryRateLimit, memoryRateLimit } from "@/lib/server/rate-limit";
import { signPayload } from "@/lib/server/lead-delivery";

describe("contactSchema", () => {
  const valid = {
    fullName: "Alex Morgan",
    businessName: "Northwind Co",
    email: "alex@northwind.example",
    phone: "+1 555 010 9988",
    service: "ai-solutions",
    budget: "5k-15k",
    details: "We want to automate inbound lead qualification and connect our CRM.",
    consent: true,
  };

  it("accepts a valid consultation payload", () => {
    const result = contactSchema.safeParse(valid);
    expect(result.success).toBe(true);
  });

  it("rejects missing consent and invalid email", () => {
    const result = contactSchema.safeParse({ ...valid, email: "not-an-email", consent: false });
    expect(result.success).toBe(false);
  });

  it("rejects short project details", () => {
    const result = contactSchema.safeParse({ ...valid, details: "Too short" });
    expect(result.success).toBe(false);
  });
});

describe("memoryRateLimit", () => {
  beforeEach(() => __resetMemoryRateLimit());

  it("blocks after exceeding max requests in window", () => {
    expect(memoryRateLimit("127.0.0.1", 2, 60).allowed).toBe(true);
    expect(memoryRateLimit("127.0.0.1", 2, 60).allowed).toBe(true);
    const blocked = memoryRateLimit("127.0.0.1", 2, 60);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });
});

describe("signPayload", () => {
  it("produces deterministic HMAC-SHA256 hex signatures", () => {
    const sig1 = signPayload("secret", "1700000000", '{"ok":true}');
    const sig2 = signPayload("secret", "1700000000", '{"ok":true}');
    expect(sig1).toBe(sig2);
    expect(sig1).toMatch(/^[a-f0-9]{64}$/);
  });
});
