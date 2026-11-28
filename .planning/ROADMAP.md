# Roadmap: Margin — Dropshipping Profit Tracker

## Phases

- [ ] **Phase 1: MVP Foundation** — Marketing site, interactive Profit Calculator, multi-currency, local scenario save/compare/delete, CSV export
- [ ] **Phase 2: Authentication & Cloud Database** — Supabase Auth, Onboarding wizard, PostgreSQL schema, multi-store & cloud scenario sync
- [ ] **Phase 3: Business Management & Analytics** — Full Dashboard, Product/Order/Expense/Ad modules, Product Comparison, CSV/Excel/PDF Reports
- [ ] **Phase 4: Monetization, Admin & Help Center** — Free/Starter/Pro Stripe billing, server-side plan limits, RBAC Admin Dashboard, Help Center & Compliance
- [ ] **Phase 5: Platform Integrations** — Shopify, WooCommerce, Meta Ads, TikTok Ads, Google Ads OAuth & automated sync
- [ ] **Phase 6: Advanced Analytics & Smart Alerts** — Profit forecasting, automated scheduled reports, actionable insights, threshold alerts

## Phase Details

### Phase 1: MVP Foundation
**Goal**: Deliver a production-quality, responsive Margin web application featuring the public marketing landing experience and a rock-solid Profit Calculator with multi-currency support, local scenario persistence, side-by-side comparison, and CSV export.
**Depends on**: Nothing (first phase)
**Requirements**: `FR-05`, `FR-06`, `FR-13` (CSV), `FR-14`, `FR-22`
**Success Criteria (PRD §27 — 13/13 MVP Checklist)**:
1. Accessible and responsive on desktop (`1440px`), tablet (`768px`), and mobile (`375px`)
2. User can enter Selling Price, Product Cost, Shipping Cost, Payment Fee %, Ad Cost, Refund Allowance %, Other Costs, and Order Volume
3. Live calculation of Payment Fee, Refund Allowance, Non-Ad Costs, Profit per Order, Profit Margin %, Break-Even Ad Spend, Break-Even ROAS, and Estimated Monthly Profit
4. Zero and negative break-even values are handled safely without `NaN`/`Infinity` or division errors
5. User can switch currencies (`USD`, `EUR`, `GBP`, `INR`, `CAD`, `AUD`) with proper symbol/locale formatting
6. User can save named scenarios, compare scenarios side-by-side, delete with confirmation, and persist across browser refreshes (`localStorage`)
7. User can export calculator results and scenario comparisons to CSV
8. Clear distinction & disclaimer between estimated scenario profit and actual accounting profit
**UI Contract**: [01-UI-SPEC.md](phases/01-mvp-foundation/01-UI-SPEC.md)

### Phase 2: Authentication & Cloud Database
**Goal**: Convert Margin from browser-local persistence into a secure, multi-store, account-backed SaaS platform.
**Depends on**: Phase 1
**Requirements**: `FR-01`, `FR-02`, `FR-03`, `FR-04`, `CLOUD-01`
**Success Criteria**:
1. Email/password registration, login, password reset, email verification, and Google OAuth work end-to-end
2. Onboarding wizard configures store name, platform, country, currency, experience level, and monthly order estimate
3. PostgreSQL tables enforce owner/store isolation; locally saved Phase 1 scenarios can import into the user's cloud account

### Phase 3: Business Management & Analytics
**Goal**: Deliver the full operational suite—Dashboard KPIs/charts, Products, Orders, Expenses, Advertising Tracker, Product Comparison, and Multi-format Reports.
**Depends on**: Phase 2
**Requirements**: `FR-07`, `FR-08`, `FR-09`, `FR-10`, `FR-11`, `FR-12`, `FR-13`, `FR-15`
**Success Criteria**:
1. Dashboard renders all 10 KPI cards, 6 Recharts visualizations, 7 widgets, and 7 date-range filters accurately
2. Product, Order, Expense, and Ad Campaign CRUD & calculated metrics (ROAS, CPA, CPC, CTR, CVR) work without double-counting expenses
3. Reports export cleanly in CSV, Excel, and PDF with business metadata and currency

### Phase 4: Monetization, Admin & Help Center
**Goal**: Launch Freemium SaaS billing, server-side plan limits, RBAC Admin Dashboard, Help Center, and international compliance pages.
**Depends on**: Phase 3
**Requirements**: `FR-18`, `FR-19`, `FR-21`
**Success Criteria**:
1. Free (`$0`, 3 saved products), Starter (`$9/mo`), and Pro (`$19/mo`) monthly/annual subscriptions process via Stripe with server-side limit enforcement
2. Admin Dashboard is strictly gated by server-side RBAC and records audit logs
3. Help Center, FAQ, Legal/Privacy/GDPR export & account deletion flows are live

### Phase 5: Platform Integrations
**Goal**: Connect external e-commerce stores and ad platforms with secure OAuth and reliable sync pipelines.
**Depends on**: Phase 4
**Requirements**: `FR-16`, `FR-17`
**Success Criteria**:
1. OAuth connection, encrypted token storage, manual/automatic sync, status tracking, and disconnect flows work for Shopify, WooCommerce, Meta Ads, TikTok Ads, Google Ads

### Phase 6: Advanced Analytics & Smart Alerts
**Goal**: Provide predictive profit forecasting, automated reports, and configurable threshold alerts.
**Depends on**: Phase 5
**Requirements**: `FR-20`
**Success Criteria**:
1. Configurable alerts trigger for low/negative margin, high ad spend, break-even ROAS breach, billing failures, and sync errors
2. Forecasting and automated weekly/monthly report delivery operate asynchronously

## Progress

| Phase | Plans Complete | Status | Completed |
|---|---|---|---|
| 1. MVP Foundation | 1/1 | Complete (Built & Verified) | 2026-11-27 |
| 2. Authentication & Cloud Database | 1/2 | UI & Schema Built (Needs Supabase keys) | - |
| 3. Business Management & Analytics | 1/1 | Interactive Workspace Built | 2026-11-27 |
| 4. Monetization, Admin & Help Center | 0/? | Pending | - |
| 5. Platform Integrations | 0/? | Pending | - |
| 6. Advanced Analytics & Smart Alerts | 0/? | Pending | - |
