# Requirements: Margin — Dropshipping Profit Tracker

**Defined:** 2026-11-27
**Source:** [PRD-Margin.md](../docs/PRD-Margin.md)

## Functional Requirements (FR-01 to FR-22)

### Calculator & MVP Foundation (Phase 1)
- [ ] **FR-05 (Critical):** Profit Calculator accepting Selling Price ($SP$), Product Cost ($PC$), Shipping Cost ($SC$), Payment Fee % ($Fee\%$), Advertising Cost/order ($AC$), Refund Allowance % ($Refund\%$), Other Costs ($OC$), Order Volume, and Currency; computing $PF$, $RA$, $NC$, $Profit$, $Margin$, $BEAS$, $BE\ ROAS$, and $Monthly\ Profit$ with safe handling of zero/negative values (no `NaN`/`Infinity`).
- [ ] **FR-06:** Save named calculator scenarios locally (`localStorage` in Phase 1, cloud-synced in Phase 2), compare scenarios side-by-side (pricing/supplier/ad budget deltas), and delete with confirmation.
- [ ] **FR-14:** Multi-currency selection & locale-aware formatting (`USD`, `EUR`, `GBP`, `INR`, `CAD`, `AUD`+).
- [ ] **FR-13 (MVP Slice):** CSV export of calculator breakdown and scenario comparisons.
- [ ] **FR-22:** Mobile-responsive UI (`375px` mobile, `768px` tablet, `1024px+` desktop) with public landing page (`Home`, `Features`, `How It Works`, `Pricing`, FAQ, Hero CTA *"Know Your Real Dropshipping Profit."*).

### Authentication, Onboarding & Cloud Persistence (Phase 2)
- [ ] **FR-01:** User registration (Full name, Email, Password, Confirm password, Terms acceptance) + Google OAuth.
- [ ] **FR-02:** Secure login, logout, session management, and route protection.
- [ ] **FR-03:** Forgot password, reset password, and email verification flows.
- [ ] **FR-04:** Post-signup onboarding wizard (store name, e-commerce platform, operating country, default currency, experience level, monthly order estimate; optional steps skippable).
- [ ] **CLOUD-01:** PostgreSQL/Supabase schema (`Users`, `Stores`, `Product_Scenarios`, `Audit_Logs`) with strict row-level ownership controls and migration from local scenarios.

### Core Business Management & Analytics (Phase 3)
- [ ] **FR-07:** Product Management CRUD (`Active`, `Draft`, `Testing`, `Profitable`, `Unprofitable`, `Archived`), SKU, supplier, costs, search/filter/sort by profitability, detail view, export.
- [ ] **FR-08:** Side-by-side Product Comparison matrix using live entered product metrics + export.
- [ ] **FR-09:** Advertising Tracker (Meta, TikTok, Google, Manual campaigns) computing ROAS, CPA, CPC, CTR, CVR.
- [ ] **FR-10:** Order Management CRUD with 8 statuses (`Pending`..`Partially Refunded`), order profitability, search/filter/export.
- [ ] **FR-11:** Expense Management across 9 categories with receipt attachments and double-counting prevention against order-level costs.
- [ ] **FR-12:** Dashboard workspace with 10 KPI cards, 6 interactive Recharts visualizations, 7 operational widgets.
- [ ] **FR-15:** Global date filters (`Today`, `Yesterday`, `Last 7 days`, `Last 30 days`, `This month`, `Last month`, `Custom range`).
- [ ] **FR-13 (Full):** Downloadable reports (P&L, Product, Ad, Order, Expense, Monthly, Custom) in CSV, Excel, and PDF.

### Monetization, Admin & Help (Phase 4)
- [ ] **FR-18:** Freemium subscriptions (Free `$0`, Starter `$9/mo`, Pro `$19/mo`, monthly & yearly billing, Stripe Checkout, invoices, server-side plan limit enforcement).
- [ ] **FR-19:** Role-based Admin Dashboard (user/subscriber/revenue metrics, plan & feature flags, integration health, error monitoring, audit logs).
- [ ] **FR-21:** Help Center (FAQ, guides, tutorials, support/bug/feedback forms) + Compliance pages (Privacy Policy, Terms, GDPR/Indian privacy account deletion & data export).

### Integrations & Intelligence (Phases 5–6)
- [ ] **FR-16:** E-commerce store integrations (Shopify, WooCommerce) via OAuth, manual/auto sync, sync history.
- [ ] **FR-17:** Ad platform integrations (Meta Ads, TikTok Ads, Google Ads) + PayPal payment support.
- [ ] **FR-20:** Configurable notifications & alerts (low/negative margin, high ad cost, break-even ROAS warning, billing/sync alerts, monthly summary).

## Traceability

| Requirement | Phase | Status |
|---|---|---|
| FR-05, FR-06, FR-14, FR-13 (CSV), FR-22 | Phase 1 | Pending |
| FR-01, FR-02, FR-03, FR-04, CLOUD-01 | Phase 2 | Pending |
| FR-07, FR-08, FR-09, FR-10, FR-11, FR-12, FR-13 (Full), FR-15 | Phase 3 | Pending |
| FR-18, FR-19, FR-21 | Phase 4 | Pending |
| FR-16, FR-17 | Phase 5 | Pending |
| FR-20, Forecasting & AI Insights | Phase 6 | Pending |
