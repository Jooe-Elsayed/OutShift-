"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, Loader } from "lucide-react";
import { budgetOptions, contact, serviceOptions } from "@/config/content";
import { useConsultation } from "@/components/layout/ConsultationContext";
import { ArrowGlyph, buttonClasses } from "@/components/ui/Button";
import { RevealLines } from "@/components/animations/RevealLines";
import {
  contactDefaults,
  contactSchema,
  HONEYPOT_FIELD,
  type ContactApiResponse,
  type ContactFormValues,
} from "@/lib/validation/contact";
import { cn } from "@/lib/utils";

type SubmitState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

const inputBase =
  "w-full border border-carbon/20 bg-white px-4 py-3 text-sm text-carbon placeholder:text-graphite/60 transition-colors focus:border-cobalt focus:outline-none";

export function ContactSection() {
  const { selectedService } = useConsultation();
  const [honeypot, setHoneypot] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: "idle" });

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: contactDefaults,
  });

  useEffect(() => {
    if (selectedService) {
      setValue("service", selectedService, { shouldValidate: true, shouldDirty: true });
    }
  }, [selectedService, setValue]);

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState({ kind: "submitting" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, [HONEYPOT_FIELD]: honeypot }),
      });

      const contentType = response.headers.get("content-type") ?? "";
      if (!contentType.includes("application/json")) {
        setSubmitState({
          kind: "error",
          message:
            "Our enquiry endpoint is not available in this static preview. Deploy on Vercel or run with a backend server to enable submissions.",
        });
        return;
      }

      const data = (await response.json()) as ContactApiResponse;

      if (data.ok) {
        setSubmitState({ kind: "success", message: data.message });
        reset(contactDefaults);
        setHoneypot("");
        return;
      }

      if (data.fieldErrors) {
        for (const [field, msg] of Object.entries(data.fieldErrors)) {
          if (msg) setError(field as keyof ContactFormValues, { message: msg });
        }
      }
      setSubmitState({ kind: "error", message: data.message });
    } catch {
      setSubmitState({
        kind: "error",
        message: "A network error occurred while sending your message. Please try again.",
      });
    }
  };

  return (
    <section id="contact" className="bg-ivory section-y">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        {/* Left editorial column */}
        <div className="space-y-6 lg:col-span-5">
          <p className="label-mono text-cobalt" data-reveal>
            07 / START A CONVERSATION
          </p>
          <h2 className="font-display text-[length:var(--text-h2)] font-semibold uppercase leading-[0.92] tracking-[-0.04em] text-carbon">
            <RevealLines lines={contact.headline} trigger="scroll" highlight={{ indexes: [1], className: "text-cobalt" }} />
          </h2>
          <p className="max-w-md text-base leading-relaxed text-graphite sm:text-lg" data-reveal>
            {contact.body}
          </p>

          <div className="border-t border-carbon/15 pt-6 text-sm text-graphite" data-reveal>
            <p className="label-mono mb-2 text-carbon">WHAT HAPPENS NEXT</p>
            <ol className="space-y-2">
              <li>01 — We review your goals and current stack.</li>
              <li>02 — We schedule a focused discovery conversation.</li>
              <li>03 — You receive a clear, tailored plan of action.</li>
            </ol>
          </div>
        </div>

        {/* Right consultation form */}
        <div className="border border-carbon/15 bg-white p-6 sm:p-10 lg:col-span-7" data-reveal>
          {submitState.kind === "success" ? (
            <div role="status" aria-live="polite" className="space-y-5 py-8">
              <div className="inline-flex size-12 items-center justify-center bg-ice text-cobalt">
                <CircleCheck className="size-6" aria-hidden />
              </div>
              <h3 className="font-display text-2xl font-semibold text-carbon">Enquiry received.</h3>
              <p className="max-w-lg text-base leading-relaxed text-graphite">{submitState.message}</p>
              <button
                type="button"
                onClick={() => setSubmitState({ kind: "idle" })}
                className={buttonClasses("secondary")}
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
              {/* Honeypot field — visually hidden, never filled by humans */}
              <div aria-hidden="true" className="sr-only">
                <label htmlFor="contact-honeypot">Company Website</label>
                <input
                  id="contact-honeypot"
                  name={HONEYPOT_FIELD}
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-fullName" className="label-mono mb-2 block text-carbon">
                    Full Name *
                  </label>
                  <input
                    id="contact-fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Alex Morgan"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? "err-fullName" : undefined}
                    className={cn(inputBase, errors.fullName && "border-red-600")}
                    {...register("fullName")}
                  />
                  {errors.fullName ? (
                    <p id="err-fullName" role="alert" className="mt-1.5 text-xs text-red-700">
                      {errors.fullName.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="contact-businessName" className="label-mono mb-2 block text-carbon">
                    Business Name *
                  </label>
                  <input
                    id="contact-businessName"
                    type="text"
                    autoComplete="organization"
                    placeholder="Your company"
                    aria-invalid={Boolean(errors.businessName)}
                    aria-describedby={errors.businessName ? "err-businessName" : undefined}
                    className={cn(inputBase, errors.businessName && "border-red-600")}
                    {...register("businessName")}
                  />
                  {errors.businessName ? (
                    <p id="err-businessName" role="alert" className="mt-1.5 text-xs text-red-700">
                      {errors.businessName.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-email" className="label-mono mb-2 block text-carbon">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "err-email" : undefined}
                    className={cn(inputBase, errors.email && "border-red-600")}
                    {...register("email")}
                  />
                  {errors.email ? (
                    <p id="err-email" role="alert" className="mt-1.5 text-xs text-red-700">
                      {errors.email.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="contact-phone" className="label-mono mb-2 block text-carbon">
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+1 555 010 9988"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "err-phone" : undefined}
                    className={cn(inputBase, errors.phone && "border-red-600")}
                    {...register("phone")}
                  />
                  {errors.phone ? (
                    <p id="err-phone" role="alert" className="mt-1.5 text-xs text-red-700">
                      {errors.phone.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-service" className="label-mono mb-2 block text-carbon">
                    Service Interested In *
                  </label>
                  <select
                    id="contact-service"
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? "err-service" : undefined}
                    className={cn(inputBase, errors.service && "border-red-600")}
                    {...register("service")}
                  >
                    <option value="">Select a service</option>
                    {serviceOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {errors.service ? (
                    <p id="err-service" role="alert" className="mt-1.5 text-xs text-red-700">
                      {errors.service.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="contact-budget" className="label-mono mb-2 block text-carbon">
                    Estimated Budget *
                  </label>
                  <select
                    id="contact-budget"
                    aria-invalid={Boolean(errors.budget)}
                    aria-describedby={errors.budget ? "err-budget" : undefined}
                    className={cn(inputBase, errors.budget && "border-red-600")}
                    {...register("budget")}
                  >
                    <option value="">Select a budget range</option>
                    {budgetOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {errors.budget ? (
                    <p id="err-budget" role="alert" className="mt-1.5 text-xs text-red-700">
                      {errors.budget.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label htmlFor="contact-details" className="label-mono mb-2 block text-carbon">
                  Project Details *
                </label>
                <textarea
                  id="contact-details"
                  rows={4}
                  placeholder="Tell us about your goals, current tools, and what you want to automate or improve."
                  aria-invalid={Boolean(errors.details)}
                  aria-describedby={errors.details ? "err-details" : undefined}
                  className={cn(inputBase, errors.details && "border-red-600")}
                  {...register("details")}
                />
                {errors.details ? (
                  <p id="err-details" role="alert" className="mt-1.5 text-xs text-red-700">
                    {errors.details.message}
                  </p>
                ) : null}
              </div>

              <div>
                <label className="flex items-start gap-3 text-sm text-graphite">
                  <input
                    id="contact-consent"
                    type="checkbox"
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={errors.consent ? "err-consent" : undefined}
                    className="mt-1 size-4 shrink-0 accent-cobalt"
                    {...register("consent")}
                  />
                  <span>
                    I agree that OUTSHIFT may contact me regarding this enquiry in line with the{" "}
                    <Link href="/privacy" className="text-cobalt underline underline-offset-4 hover:text-carbon">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
                {errors.consent ? (
                  <p id="err-consent" role="alert" className="mt-1.5 text-xs text-red-700">
                    {errors.consent.message}
                  </p>
                ) : null}
              </div>

              {submitState.kind === "error" ? (
                <div
                  role="alert"
                  className="flex items-start gap-3 border border-red-600/30 bg-red-50 p-4 text-sm text-red-900"
                >
                  <CircleAlert className="mt-0.5 size-4 shrink-0 text-red-700" aria-hidden />
                  <span>{submitState.message}</span>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={submitState.kind === "submitting"}
                className={cn(buttonClasses("primary"), "w-full sm:w-auto")}
              >
                {submitState.kind === "submitting" ? (
                  <>
                    <Loader className="size-4 animate-spin" aria-hidden />
                    <span>Sending enquiry…</span>
                  </>
                ) : (
                  <>
                    <span>Make the Shift</span>
                    <ArrowGlyph />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
