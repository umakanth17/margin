# Page Design Override — Dashboard (`/dashboard`)

Inherits all brand colors (`#0D3B2E` primary, `#84CC16`/`#A3E635` accent), typography (`Manrope` / `DM Sans` / `DM Mono`), and accessibility rules from [MASTER.md](../MASTER.md).

## Design Dials
- **Variance:** 5/10 — Modern bento KPI + analytics grid
- **Motion:** 3/10 — Subtle skeleton-to-data transitions (`prefers-reduced-motion` safe)
- **Density:** 8/10 — Dense operational analytics

## Layout & Chart Rules
- **KPI Strip:** Responsive grid (`1` col mobile, `2` col tablet, `5` col desktop for 10 KPIs across 2 rows).
- **Charts (`Recharts`):**
  - Revenue vs Expenses: Dual-line / grouped bar with solid + dashed strokes and direct labels.
  - Profit Over Time: Area chart with forest-green stroke and 15% lime fill.
  - Product Profitability: Horizontal sorted bar chart with positive/negative zero-axis.
  - Always provide skeleton placeholders to prevent layout shift (CLS = 0).
- **Date Filter Bar:** `Today`, `Yesterday`, `Last 7 days`, `Last 30 days`, `This month`, `Last month`, `Custom`.
