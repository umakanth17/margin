# Page Design Override — Profit Calculator (`/calculator`)

Inherits all brand colors (`#0D3B2E` primary, `#84CC16`/`#A3E635` accent), typography (`Manrope` / `DM Sans` / `DM Mono`), and accessibility rules from [MASTER.md](../MASTER.md).

## Design Dials
- **Variance:** 4/10 — Structured financial tool
- **Motion:** 2/10 — Instant numeric updates, subtle 150ms transitions (no overshoot on tables)
- **Density:** 8/10 — High-density workspace (`8px`–`24px` compact padding)

## Layout & UX Rules
- **Two-Column Split (`>=1024px`):** `5/12` Input Panel (sticky on desktop) + `7/12` Live Output, Breakdown Chart, and Sensitivity Table. Single-column stacked on mobile (`<1024px`) with sticky bottom Net Profit summary bar on `375px`.
- **Safe Math:** Every input validated inline (`>= 0`, percentages `0–100`); zero or negative Break-Even Ad Spend ($BEAS \le 0$) renders `"N/A"` with warning badge instead of `Infinity`/`NaN`.
- **Tabular Numbers:** Every monetary output, percentage, and ROAS metric uses `font-mono tabular-nums`.
- **Comparison Drawer/Table:** Supports 2–4 saved scenarios side-by-side with best-in-column indicator and confirmation modal before deletion.
