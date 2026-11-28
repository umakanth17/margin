# Margin — Dropshipping Profit Tracker (PRD v1.0)

## 1. Product Overview
- **Product name:** Margin
- **Product type:** SaaS Web Application
- **Category:** E-commerce Finance & Profit Analytics
- **Primary users:** Dropshippers, e-commerce entrepreneurs, agencies
- **Target market:** Global
- **Business model:** Freemium + Monthly/Yearly Subscription
- **Primary platform:** Responsive Web Application
- **Reference URL:** https://dropshipping-profit.hatchable.site

### 1.1 Product Vision
Margin is an international dropshipping profit-tracking platform that helps e-commerce sellers understand their actual business profitability. It allows users to calculate profit, monitor product costs, track advertising expenses, analyze orders, compare products, and make data-driven business decisions from one dashboard.

### 1.2 Problem Statement
Dropshipping sellers struggle to calculate actual profits because expenses are spread across platforms:
- Product purchase costs
- Shipping and fulfillment costs
- Advertising expenses
- Payment gateway fees
- Refunds and returns
- Discounts and other operating expenses

Manual spreadsheets lead to mistakes and poor business decisions.

### 1.3 Proposed Solution
Margin centralizes profit & margin calculation, product cost tracking, ad performance monitoring, order & expense management, product profitability comparison, financial reports, and analytics.

## 2. Goals & Objectives
- Make dropshipping profit calculations simple and accurate.
- Help sellers identify profitable and unprofitable products.
- Reduce manual spreadsheet work.
- Provide a centralized financial dashboard.
- Support international currencies and markets.
- Build a scalable subscription-based SaaS business.

| Objective | Success Measurement |
|---|---|
| User acquisition | New registered users |
| User engagement | Weekly active users |
| Product usage | Calculations and products tracked |
| Retention | Monthly returning users |
| Monetization | Paid subscriptions |
| Customer satisfaction | User feedback and retention |

## 3. Target Audience
- **Beginner dropshippers:** Starting first store, need simple profit calculations.
- **Experienced dropshippers:** Managing multiple products & ad campaigns, need advanced analytics.
- **E-commerce business owners:** Managing Shopify/WooCommerce stores, orders, expenses, reports.
- **Digital marketing agencies:** Managing client ad campaigns, comparing product performance, tracking ad profitability.
- **E-commerce brands:** Multi-store revenue, expenses, growth analysis.

## 4. Product Scope (15 Modules)
1. Marketing Website
2. Authentication
3. Onboarding
4. Dashboard
5. Profit Calculator
6. Product Manager
7. Advertising Tracker
8. Order Management
9. Expense Management
10. Analytics
11. Reports
12. Integrations
13. Subscription Management
14. Admin Dashboard
15. Help Center

## 5. Website Pages, Auth & Onboarding
### 5.1 Public Website
Pages: Home, Features, How It Works, Pricing, About Us, Contact, Login, Register, Privacy Policy, Terms and Conditions.
- **Hero Heading:** "Know Your Real Dropshipping Profit."
- **Hero Description:** "Track every cost, calculate product profitability, and make smarter business decisions with one powerful platform."
- **CTAs:** Primary: `Start Free` | Secondary: `Explore Features`
- **Homepage Sections:** Hero, Problem & Solution, Main Features, How Margin Works, Dashboard Preview, Pricing Plans, FAQ, Final Registration CTA, Footer.

### 5.2 Authentication Pages
Login, Register (Full name, Email, Password, Confirm password, Terms acceptance), Forgot Password, Reset Password, Email Verification, Google OAuth, Session Management, Logout, Role-based access.

### 5.3 Onboarding
Business/store name, E-commerce platform, Primary operating country, Default currency, Business experience level, Monthly order estimate (skippable optional fields).

## 6. Dashboard Module
- **KPI Cards:** Total Revenue, Total Orders, Total Product Costs, Total Advertising Costs, Total Expenses, Net Profit, Profit Margin, Average Order Value (AOV), Average Cost Per Acquisition (CPA), Return on Ad Spend (ROAS).
- **Charts:** Revenue vs Expenses, Profit Over Time, Sales Performance, Advertising Performance, Product Profitability, Monthly Business Growth.
- **Widgets:** Top profitable products, Least profitable products, Recent orders, Recent expenses, Advertising campaign performance, Profit alerts, Monthly performance summary.
- **Date Filters:** Today, Yesterday, Last 7 days, Last 30 days, This month, Last month, Custom date range.

## 7. Profit Calculator Module (Core)
### 7.1 Inputs
Selling Price ($SP$), Product Cost ($PC$), Shipping Cost ($SC$), Payment Fee % ($Fee\%$), Advertising Cost per order ($AC$), Refund Allowance % ($Refund\%$), Other Costs ($OC$), Order Volume, Currency.

### 7.2 Calculation Formulas
- $PF = SP \times \frac{Fee\%}{100}$
- $RA = SP \times \frac{Refund\%}{100}$
- $NC = PC + SC + PF + RA + OC$
- $Profit = SP - NC - AC$
- $Margin = \frac{Profit}{SP} \times 100$ (handle $SP \le 0$ safely)
- $BEAS = SP - NC$
- $BE\ ROAS = \frac{SP}{BEAS}$ (handle $BEAS \le 0$ safely without division errors)
- $Monthly\ Profit = Profit \times Order\ Volume$

### 7.3 Outputs & Features
- Outputs: Revenue/order, Total costs/order, Advertising costs, Profit/order, Profit margin, Break-even ad spend, Break-even ROAS, Estimated monthly profit, Profitability status.
- Features: Save calculations, Name scenarios, Compare selling prices / supplier costs / ad budgets, Bulk order profitability, Currency switching, Export results (CSV), Reset calculator.
- Accounting distinction: Clearly distinguish estimated profit from actual accounting profit.

## 8–18. Core SaaS Modules Summary
- **Product Manager (8):** Full CRUD, SKU, supplier, costs, statuses (`Active`, `Draft`, `Testing`, `Profitable`, `Unprofitable`, `Archived`), search/filter/sort by profitability, product detail & export.
- **Advertising Tracker (9):** Meta Ads, TikTok Ads, Google Ads, Manual campaigns; calculates ROAS, CPA, CPC, CTR, CVR.
- **Order Management (10):** CRUD, statuses (`Pending`, `Confirmed`, `Processing`, `Shipped`, `Delivered`, `Cancelled`, `Refunded`, `Partially Refunded`), order profitability, export.
- **Expense Management (11):** Categories (Product purchases, Shipping, Advertising, Software, Store subscriptions, Payment fees, Packaging, Employee, Other), receipt attachment, avoid double-counting order-level expenses.
- **Analytics (12) & Product Comparison (13):** Revenue, profit, product, ad, and business analytics with filters; side-by-side product comparison + export.
- **Reports (14):** P&L summary, product profitability, ad, order, expense, monthly, custom date-range reports in CSV, Excel, PDF.
- **Integrations (15):** Shopify, WooCommerce, Meta Ads, TikTok Ads, Google Ads, Stripe, PayPal (OAuth, token storage, manual/auto sync, sync logs).
- **Subscriptions (16):** Free ($0, calculator, 3 saved products, CSV), Starter ($9/mo, unlimited products, comparison, ad tracking, Excel), Pro ($19/mo, integrations, advanced analytics, automated reports) + server-side plan limit enforcement.
- **Admin Dashboard (17) & Help Center (18):** Server-side RBAC, user/plan/error/integration monitoring, audit logs; FAQ, tutorials, support/bug/feedback forms.

## 19. UI/UX Design Requirements
- **Brand:** Margin — Modern, minimal, premium
- **Primary Color:** Dark forest green
- **Accent Color:** Lime green
- **Background:** Off-white / dark charcoal
- **Text:** High-contrast neutral
- **Typography:** Manrope / DM Sans (UI/Headings), DM Mono (Numbers)
- **Layout:** Left sidebar nav, top nav bar, main content area, KPI cards, interactive charts, data tables, mobile responsive nav.

## 20–25. Technical, Security, I18n & Notifications
- **Stack:** Next.js (App Router) + React, Tailwind CSS, FastAPI or Next.js server, PostgreSQL (Supabase), Supabase Auth, Recharts, Stripe, Supabase Storage, Sentry.
- **Database Entities:** Users, Stores, Products, Product_Costs, Product_Scenarios, Orders, Order_Items, Ad_Campaigns, Ad_Performance, Expenses, Refunds, Integrations, Subscriptions, Payments, Reports, Audit_Logs.
- **I18n & Compliance:** USD, EUR, GBP, INR, CAD, AUD+, currency formatting, timezone, GDPR & Indian privacy compliance, account deletion/data export, disclaimer that estimates are not professional tax/legal/accounting advice.
- **Notifications:** Low/negative margin, high ad cost, BE ROAS warning, renewal/payment failure, sync failure, monthly summary.

## 26–30. Development Roadmap & MVP Acceptance Criteria
### Phases
1. **Phase 1 — MVP foundation:** Landing/dashboard interface, Profit calculator, Currency selection, Margin & break-even calculations, Save & compare scenarios, CSV export, Local browser persistence.
2. **Phase 2 — Authentication and database:** Registration/login, profiles, PostgreSQL/Supabase, cloud-saved scenarios, multiple stores, RLS/auth.
3. **Phase 3 — Business management:** Product manager, order manager, expense manager, ad tracker, dashboard analytics, product comparison.
4. **Phase 4 — Monetization:** Free/Starter/Pro plans, Stripe checkout, billing history, server-side plan limits.
5. **Phase 5 — Platform integrations:** Shopify, WooCommerce, Meta/TikTok/Google Ads, auto-sync.
6. **Phase 6 — Advanced analytics:** Forecasting, automated reports, insights, smart alerts.

### Phase 1 MVP Acceptance Criteria (13 items)
1. Access on desktop and mobile.
2. Enter selling price and product costs.
3. Enter advertising cost and payment fee.
4. Correctly calculate profit per order.
5. Correctly calculate profit margin.
6. Correctly calculate break-even ROAS when valid.
7. Change currency.
8. Save named scenarios.
9. Compare saved scenarios.
10. Delete saved scenarios.
11. Export data as CSV.
12. Handle invalid or zero values safely.
13. Saved scenarios persist after browser refresh.
