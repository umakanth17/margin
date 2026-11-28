# Margin — Dropshipping Profit Tracker

## What This Is
Margin is an international dropshipping profit-tracking SaaS web application built to replace error-prone manual spreadsheets with a unified financial intelligence workspace. Sellers, e-commerce brands, and agencies use Margin to calculate true per-order profitability, compare product scenarios, manage products/orders/expenses/ad spend, and monitor net profit and ROAS across currencies.

## Core Value
**Every Cost. Every Sale. Every Profit. All in One Place.**
Give dropshippers instant, accurate unit economics and break-even visibility—distinguishing live scenario estimates from actual accounting profit—before scaling ad spend or committing capital.

## Requirements

### Validated
- PRD v1.0 specification ingested at [PRD-Margin.md](docs/PRD-Margin.md)
- UI/UX Pro Max design system tokens persisted at [MASTER.md](design-system/margin/MASTER.md)

### Active
- [ ] **Phase 1 — MVP Foundation:** Public marketing landing page + interactive Profit Calculator + multi-currency support (`USD`, `EUR`, `GBP`, `INR`, `CAD`, `AUD`) + named scenario save/compare/delete (`localStorage`) + CSV export + responsive light/dark Forest & Lime UI
- [ ] **Phase 2 — Authentication & Cloud Database:** Supabase Auth (email/password, Google OAuth, reset/verification), Onboarding wizard, PostgreSQL schema with RLS, cloud-saved scenarios, multi-store support
- [ ] **Phase 3 — Business Management:** Dashboard KPIs & Recharts analytics, Product Manager, Order Manager, Expense Manager (no double-counting), Advertising Tracker (Meta/TikTok/Google/Manual), Product Comparison, Reports (CSV/Excel/PDF)
- [ ] **Phase 4 — Monetization & Admin:** Free ($0, 3 saved products) / Starter ($9/mo) / Pro ($19/mo) plans, Stripe Checkout & billing history, server-side plan limits, RBAC Admin Dashboard, Help Center
- [ ] **Phase 5 — Platform Integrations:** OAuth & sync pipelines for Shopify, WooCommerce, Meta Ads, TikTok Ads, Google Ads, PayPal
- [ ] **Phase 6 — Advanced Analytics:** Profit forecasting, automated scheduled reports, smart margin/ROAS alerts, AI insights

### Out of Scope (Current Milestone / Deferred)
- Native iOS/Android mobile apps (responsive web first)
- Automated external ad/store API sync in Phase 1–3 (manual entry first, OAuth sync in Phase 5)
- Tax filing / legal accounting certification (explicit estimate disclaimer required)

## Technical Constraints & Stack
- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS
- **Charts & Icons:** Recharts, Lucide React / Phosphor Icons
- **Typography:** Manrope (headings), DM Sans (UI/body), DM Mono (`tabular-nums` financials)
- **Backend & Data (Phase 2+):** Next.js Server Actions / API Routes (or FastAPI), PostgreSQL + Supabase Auth & Storage, Stripe Payments, Sentry Monitoring
- **Security & Compliance:** Owner/store scoping on every record, server-side plan limit & RBAC enforcement, GDPR & Indian data protection readiness

## Key Decisions
| Decision | Rationale | Outcome |
|---|---|---|
| Phased SaaS rollout (Phase 1 MVP local -> Phase 2 Auth/DB -> Phase 3 Ops -> Phase 4 Billing -> Phase 5 Integrations -> Phase 6 Forecasting) | Matches PRD §26 & §30 priority: ship working calculator & comparison first, then convert to account-backed SaaS | Adopted |
| Next.js App Router + Tailwind CSS + Recharts | Recommended in PRD §20.1 and matches UI/UX Pro Max `nextjs` stack guidelines | Adopted |
| Dual-theme Forest Green (`#0D3B2E`) + Lime Green (`#84CC16` / `#A3E635`) tokens | Matches PRD §19.1 brand identity with ≥4.5:1 contrast across light off-white and dark charcoal | Adopted |

---
*Last updated: 2026-11-27 after PRD ingestion and UI/UX Pro Max initialization*
