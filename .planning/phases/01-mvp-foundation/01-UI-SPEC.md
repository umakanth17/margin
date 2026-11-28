# Phase 1 UI Design Contract — MVP Foundation (`01-UI-SPEC.md`)

**Phase:** 1 — MVP Foundation
**Design System Source:** [MASTER.md](../../../design-system/margin/MASTER.md)
**Page References:** [landing.md](../../../design-system/margin/pages/landing.md) | [calculator.md](../../../design-system/margin/pages/calculator.md) | [dashboard.md](../../../design-system/margin/pages/dashboard.md)
**Status:** Ready for Planning

---

## 1. Visual Identity & Tokens

| Token | Light Mode | Dark Mode | Role |
|---|---|---|---|
| `--color-primary` | `#0D3B2E` | `#14533E` | Dark forest green brand anchor |
| `--color-accent` | `#84CC16` | `#A3E635` | Lime green profit highlights & primary CTAs |
| `--color-on-accent` | `#091C15` | `#07140F` | High-contrast text on lime |
| `--color-background` | `#F6F8F6` | `#0B110E` | Canvas background |
| `--color-card` | `#FFFFFF` | `#121B17` | Elevated panels & input groups |
| `--color-foreground` | `#0F1A15` | `#F3F7F4` | Primary ink |
| `--color-muted-foreground` | `#4B5E54` | `#97ABA0` | Secondary labels & formulas |
| `--color-border` | `#D5E0D9` | `#24342C` | 1px structural hairlines |
| `--color-destructive` | `#DC2626` | `#EF4444` | Negative profit / loss alert |
| `--color-warning` | `#D97706` | `#F59E0B` | Low margin / high ROAS warning |

### Typography Contract
- **Headings:** `Manrope` (700/800), tight tracking (`-0.02em`)
- **Body / Controls:** `DM Sans` (400/500/600)
- **Financial Numbers:** `DM Mono` (400/500) with `font-variant-numeric: tabular-nums`

---

## 2. Phase 1 Information Architecture & Routes

1. **`/` — Public Marketing Landing Page**
   - **Header:** Margin mark + nav (`Features`, `How It Works`, `Pricing`, `Calculator` pill, `Log in` / `Start Free` CTAs, theme toggle)
   - **Hero:**
     - Headline: *"Know Your Real Dropshipping Profit."*
     - Subcopy: *"Track every cost, calculate product profitability, and make smarter business decisions with one powerful platform."*
     - Primary CTA: `Start Free` (routes to `/calculator` in MVP, `/register` in Phase 2)
     - Secondary CTA: `Explore Features` (smooth-scrolls to `#features`)
     - Right/Below: Live interactive **Dashboard & Unit Economics Preview** card
   - **Sections (PRD §5.1):** Problem & Solution → Main Features (6-card bento) → How Margin Works (3 steps) → Interactive Dashboard Preview → Pricing Plans (Free `$0`, Starter `$9/mo`, Pro `$19/mo` with Monthly/Annual toggle) → FAQ Accordion → Final Registration CTA → Footer (`Privacy`, `Terms`, estimate disclaimer)

2. **`/calculator` — Core Profit Calculator & Scenario Workspace (MVP App Shell)**
   - **App Shell:** Left sidebar (`240px` desktop, drawer mobile) with Margin brand, active MVP routes (`Profit Calculator`, `Saved Scenarios`, `Compare`, `Dashboard Preview`) + Phase 2+ locked/preview navigation items clearly labeled (`Products`, `Ad Tracker`, `Orders`, `Expenses`, `Reports`, `Integrations`) so users see the full SaaS vision without dead broken links.
   - **Top Bar:** Currency switcher (`USD $`, `EUR €`, `GBP £`, `INR ₹`, `CAD C$`, `AUD A$`), Light/Dark toggle, `Export CSV` button, `Reset` button.
   - **Two-Column Calculator Grid (Desktop `12-col`: `5-col` Inputs / `7-col` Live Economics & Charts):**
     - **Left — Structured Cost Inputs:**
       - Scenario Name input + Quick Preset loader (e.g., *Winning Gadget*, *High-CPA Test*, *Break-Even Stress Test*)
       - Selling Price ($SP$), Order Volume
       - Direct & Fulfillment: Product Cost ($PC$), Shipping Cost ($SC$), Other Costs ($OC$)
       - Fees & Allowances: Payment Fee % ($Fee\%$), Refund Allowance % ($Refund\%$)
       - Marketing: Advertising Cost per Order ($AC$) + interactive CPA slider
     - **Right — Instant Output & Visual Breakdown:**
       - **Primary Hero Metric Banner:** Profit per Order, Profit Margin %, Profitability Status Pill (`Profitable` / `Break-Even` / `Unprofitable` with icon + text), Estimated Monthly Profit
       - **4-Card KPI Strip:** Revenue / Order, Total Non-Ad Costs ($NC$), Break-Even Ad Spend ($BEAS$), Break-Even ROAS ($BE\ ROAS$ — shows `"N/A (Costs ≥ Price)"` safely when $BEAS \le 0$)
       - **Cost Breakdown Waterfall / Stacked Bar Chart (`Recharts`):** Visualizing Product Cost, Shipping, Payment Fee, Refund Allowance, Other, Ad Spend, and Net Profit per unit
       - **Sensitivity Matrix / Price & Ad Spend Comparison:** Shows profit & margin across +/- price and CPA variations
       - **Save Scenario Bar:** Save to `localStorage`, update existing, or save as new variant
       - **Disclaimer Banner:** *"Estimated unit economics only — actual accounting profit may differ due to taxes, chargebacks, inventory recovery, and fixed overhead."*

3. **Scenario Comparison & Saved Scenarios Section / Tab (`/calculator#compare` or `/scenarios`)**
   - Select 2–4 saved scenarios side-by-side in a high-density comparison table highlighting the winning scenario (highest Net Profit / Margin, lowest Break-Even ROAS).
   - Actions: Load into Calculator, Duplicate, Export Selected / All to CSV, Delete (with confirmation modal).

---

## 3. Interaction, Accessibility & Validation Rules
- **Safe Math Guarantees:** Empty or negative inputs validate inline; division by zero ($SP \le 0$ or $BEAS \le 0$) never produces `NaN` or `Infinity`.
- **Keyboard & A11y:** All inputs have visible `<label>`, helper units (`$`/`%`), `aria-describedby` for formula hints, focus-visible `--color-ring`, `44px` minimum touch targets on mobile.
- **Persistence:** Auto-saves active draft + named scenarios in `localStorage` (`margin.scenarios.v1`, `margin.preferences.v1`) with versioned JSON parsing and safe fallback on corrupt storage.
- **CSV Export:** Client-side RFC-4180 escaped CSV download containing currency, all inputs, derived outputs, and timestamp.
