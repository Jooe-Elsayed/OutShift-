import { z } from "zod";
import { budgetOptions, serviceOptions } from "@/config/content";

const serviceValues = serviceOptions.map((o) => o.value) as [string, ...string[]];
const budgetValues = budgetOptions.map((o) => o.value) as [string, ...string[]];

const phonePattern = /^\+?[0-9\s().-]{7,20}$/;

/**
 * Shared consultation-form schema — used by React Hook Form on the client and
 * re-validated on the server. Never trust the client copy alone.
 */
export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, { error: "Please enter your full name." })
    .max(100, { error: "Name must be 100 characters or fewer." }),
  businessName: z
    .string()
    .trim()
    .min(2, { error: "Please enter your business name." })
    .max(120, { error: "Business name must be 120 characters or fewer." }),
  email: z
    .string()
    .trim()
    .max(254, { error: "Email address is too long." })
    .pipe(z.email({ error: "Please enter a valid email address." })),
  phone: z
    .string()
    .trim()
    .regex(phonePattern, { error: "Please enter a valid phone number, including country code." }),
  service: z.enum(serviceValues, { error: "Please choose the service you're interested in." }),
  budget: z.enum(budgetValues, { error: "Please choose an estimated budget." }),
  details: z
    .string()
    .trim()
    .min(20, { error: "Please share a little more detail (at least 20 characters)." })
    .max(2000, { error: "Project details must be 2,000 characters or fewer." }),
  consent: z.boolean().refine((value) => value === true, {
    error: "Please confirm we may contact you about your enquiry.",
  }),
});

export type ContactFormValues = z.input<typeof contactSchema>;
export type ContactPayload = z.output<typeof contactSchema>;

/** Name of the hidden honeypot field. Humans never see or fill it. */
export const HONEYPOT_FIELD = "company_website";

export const contactDefaults: ContactFormValues = {
  fullName: "",
  businessName: "",
  email: "",
  phone: "",
  service: "" as ContactFormValues["service"],
  budget: "" as ContactFormValues["budget"],
  details: "",
  consent: false,
};

export type ContactApiResponse =
  | { ok: true; message: string }
  | { ok: false; code: "validation" | "rate_limited" | "not_configured" | "delivery_failed" | "bad_request"; message: string; fieldErrors?: Partial<Record<keyof ContactFormValues, string>> };
