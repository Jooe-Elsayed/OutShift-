# OUTSHIFT — AI, Automation & Digital Marketing Agency Website

**Shift Beyond Limits.**

A production-ready Next.js App Router website for **OUTSHIFT**, built with TypeScript, Tailwind CSS v4, Framer Motion, GSAP ScrollTrigger, Three.js / React Three Fiber, React Hook Form, and Zod.

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production bundle |
| `npm run start` | Run the production server |
| `npm run typecheck` | Run TypeScript type checks (`tsc --noEmit`) |
| `npm run lint` | Run ESLint |
| `npm run test` | Run Vitest unit tests |
| `npm run test:e2e` | Run Playwright end-to-end tests |
| `npm run brand` | Regenerate SVG/PNG logo assets in `public/brand/` |

## Configuring the Consultation Form & n8n Webhook

The form submits to `POST /api/contact`, which performs server-side Zod validation, honeypot spam checks, same-origin checks, and rate limiting.

1. In n8n, add a **Webhook** trigger node (`POST`) and copy its **Production URL**.
2. Set `N8N_WEBHOOK_URL` in `.env.local` (or Vercel Environment Variables).
3. Optionally set `N8N_WEBHOOK_SECRET` to sign outgoing requests with `X-Outshift-Timestamp` and `X-Outshift-Signature` (hex HMAC-SHA256 of `${timestamp}.${rawBody}`).
4. If `N8N_WEBHOOK_URL` is not configured, `/api/contact` returns HTTP `503` with a clear error message — it never displays a false success or silently discards leads.

### Testing a Submission Locally

```bash
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Alex Morgan",
    "businessName": "Northwind Co",
    "email": "alex@northwind.example",
    "phone": "+1 555 010 9988",
    "service": "ai-solutions",
    "budget": "5k-15k",
    "details": "Looking to automate lead qualification and CRM routing.",
    "consent": true
  }'
```

## Deploying to Vercel

1. Push the repository to GitHub/GitLab/Bitbucket and import it in Vercel.
2. Add environment variables from `.env.example` in **Project → Settings → Environment Variables**.
3. For shared rate limiting across serverless instances, configure `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`.
4. Deploy — Vercel automatically builds and serves the Next.js App Router application.
