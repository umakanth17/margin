# Design System Master File — Margin

> **LOGIC:** When building a specific page, first check `design-system/margin/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Margin — Dropshipping Profit Tracker
**Generated:** 2026-11-27
**Category:** E-commerce Finance & Profit Analytics SaaS
**Design Style:** Modern, minimal, premium financial intelligence
**Design Dials:** Variance 5/10 (Balanced / Modern) | Motion 4/10 (Standard) | Density 7/10 (Standard)

---

## Global Rules

### Color Palette (PRD §19.1 Aligned — Light & Dark Modes)

#### Light Mode (Default Editorial / Finance Surface)
| Role | Hex | CSS Variable | Usage |
|------|-----|--------------|-------|
| Primary | `#0D3B2E` | `--color-primary` | Dark forest green brand, sidebar/header accents, primary headings |
| On Primary | `#FFFFFF` | `--color-on-primary` | Text/icons on dark forest green |
| Secondary | `#164E3D` | `--color-secondary` | Elevated forest surfaces, active nav pills |
| On Secondary | `#FFFFFF` | `--color-on-secondary` | Text on secondary surfaces |
| Accent / CTA | `#84CC16` | `--color-accent` | Lime green positive profit indicators, primary CTAs |
| On Accent / CTA | `#091C15` | `--color-on-accent` | High-contrast dark ink on lime green (≥7:1 contrast) |
| Background | `#F6F8F6` | `--color-background` | Crisp off-white canvas |
| Foreground | `#0F1A15` | `--color-foreground` | High-contrast neutral ink |
| Card | `#FFFFFF` | `--color-card` | Elevated card/table surfaces |
| Card Foreground | `#0F1A15` | `--color-card-foreground` | Card body text |
| Muted | `#E9EFEA` | `--color-muted` | Subtle containers, table headers, input backgrounds |
| Muted Foreground | `#4B5E54` | `--color-muted-foreground` | Secondary labels, helper text (≥4.5:1) |
| Border | `#D5E0D9` | `--color-border` | 1px subtle hairline borders |
| Destructive | `#DC2626` | `--color-destructive` | Negative profit, loss alerts, destructive actions |
| On Destructive | `#FFFFFF` | `--color-on-destructive` | Text on destructive badges/buttons |
| Warning | `#D97706` | `--color-warning` | Low-margin / break-even ROAS warnings |
| Ring | `#0D3B2E` | `--color-ring` | Keyboard focus ring |

#### Dark Mode (Dark Charcoal Finance Surface)
| Role | Hex | CSS Variable | Usage |
|------|-----|--------------|-------|
| Primary | `#14533E` | `--color-primary` | Dark forest green surface |
| On Primary | `#F3F7F4` | `--color-on-primary` | Light neutral text |
| Secondary | `#1C2923` | `--color-secondary` | Sidebar / elevated nav surfaces |
| On Secondary | `#F3F7F4` | `--color-on-secondary` | Text on secondary |
| Accent / CTA | `#A3E635` | `--color-accent` | Luminous lime green for dark surfaces |
| On Accent / CTA | `#07140F` | `--color-on-accent` | Deep charcoal ink on lime |
| Background | `#0B110E` | `--color-background` | Dark charcoal canvas |
| Foreground | `#F3F7F4` | `--color-foreground` | High-contrast off-white text |
| Card | `#121B17` | `--color-card` | Card / panel surface |
| Card Foreground | `#F3F7F4` | `--color-card-foreground` | Card body text |
| Muted | `#19241F` | `--color-muted` | Subtle container fills |
| Muted Foreground | `#97ABA0` | `--color-muted-foreground` | Secondary labels (≥4.5:1) |
| Border | `#24342C` | `--color-border` | Hairline borders in dark mode |
| Destructive | `#EF4444` | `--color-destructive` | Negative profit / errors |
| On Destructive | `#0B110E` | `--color-on-destructive` | Text on destructive |
| Warning | `#F59E0B` | `--color-warning` | Margin warnings |
| Ring | `#A3E635` | `--color-ring` | High-visibility focus ring |

### Typography (PRD §19.1)
- **Heading Font:** `Manrope` (600, 700, 800)
- **Body / UI Font:** `DM Sans` (400, 500, 600)
- **Numeric / Financial Data Font:** `DM Mono` (400, 500, 600) with `font-variant-numeric: tabular-nums`
- **Google Fonts:**
```css
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap');
```

### Spacing Variables (4px/8px Grid)
| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps, badge padding |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard card/input padding |
| `--space-lg` | `24px` / `1.5rem` | Section padding, card gaps |
| `--space-xl` | `32px` / `2rem` | Major block spacing |
| `--space-2xl` | `48px` / `3rem` | Page section breaks |
| `--space-3xl` | `64px` / `4rem` | Marketing hero vertical rhythm |

### Shadow & Elevation
- Prefer crisp `1px solid var(--color-border)` hairlines over heavy drop shadows for data surfaces.
- `--shadow-sm`: `0 1px 2px rgba(13, 59, 46, 0.05)`
- `--shadow-md`: `0 4px 12px rgba(13, 59, 46, 0.08)`
- `--shadow-lg`: `0 12px 24px rgba(13, 59, 46, 0.12)`

---

## Layout & Architecture Guidelines

### App Shell (Authenticated / Workspace Views)
- **Left Sidebar Navigation:** Fixed `240px` desktop (`64px` collapsed), slide-over drawer on mobile (`<1024px`).
- **Top Navigation Bar:** `56px` height — Page title/breadcrumb, active currency selector (`USD`, `EUR`, `GBP`, `INR`, `CAD`, `AUD`), date range filter (where applicable), theme toggle, account/demo badge.
- **Main Content Area:** Max width `1440px`, responsive grid (`12` columns on desktop, `4` on mobile).

### Financial Data & Chart Guidelines
- All currency, percentage, ROAS, and unit counts MUST use `font-mono tabular-nums` (`DM Mono`) and consistent `Intl.NumberFormat` currency formatting.
- Positive profit = Forest/Lime badge + explicit `+` sign and status text (`Profitable`); Negative profit = Destructive badge + `-` sign and status text (`Unprofitable`) — never rely on color alone.
- Charts (`Recharts`): Include accessible legend/labels, distinct stroke patterns (solid vs dashed) when comparing series, responsive container with reserved height (`Skeleton` placeholder to prevent CLS), and tabular fallback/tooltip values.
- Always surface the accounting disclaimer: *"Estimated unit economics — does not replace professional accounting, tax, or legal advice."*

### Anti-Patterns (Forbidden)
- ❌ Emojis as structural/navigation icons — use `@phosphor-icons/react` or `lucide-react` SVGs consistently.
- ❌ Color-only profit/loss status without text/icon indicators.
- ❌ Division by zero or `NaN`/`Infinity` rendered on screen (e.g., when Selling Price or Break-even Ad Spend `<= 0`).
- ❌ Layout-shifting hover transforms on dense data tables or KPI cards.
- ❌ Generic blue/purple AI slop gradients — stick strictly to Dark Forest Green + Lime Green + Neutral Charcoal/Off-white.

### Pre-Delivery Checklist
- [ ] All icons from consistent SVG family (`lucide-react` or `@phosphor-icons/react`)
- [ ] `DM Mono` + `tabular-nums` applied to all monetary & metric figures
- [ ] Light and dark mode contrast ≥ 4.5:1 for text, ≥ 3:1 for icons/borders
- [ ] Visible focus rings (`--color-ring`) on all interactive controls
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive verified at `375px`, `768px`, `1024px`, `1440px`
- [ ] Confirmation dialog before destructive actions (e.g., deleting scenarios/products)
