# Ravo Labs website — design & motion rules

Single-page marketing site for Ravo Labs (ravoHR, Ravo Fuel, Ravo POS).
Stack: React 19 + Vite + Tailwind CSS v4 (`src/index.css` holds the theme tokens and shared utilities), Lucide icons.
Run locally with `npm run dev` (port 3000). Check with `npm run lint` (tsc) and `npm run build`.

Consolidated from the project skills in `.claude/skills/` (frontend-design, web-design-guidelines) and the Impeccable craft floor.

## Product truth
- Product facts live in `src/data/products.ts` (`PRODUCTS_CONFIG`, `PRODUCT_DETAILS`, `HR_FEATURE_GROUPS`, `HR_PRICING_PLANS`, `FAQ_DATA`). Edit copy there, not in components.
- Never publish a customer review without that customer's written permission.
- Policies live in `src/data/policies.ts` (pages `/privacy`, `/terms`, `/cookies`, `/refunds`); company facts in `src/data/company.ts`, where a `null` fact is left out (and `/refunds` stays unpublished until `REFUND_RULE` is set).
- Never invent stats, customer counts, discounts, "most popular" labels or policies. Numbers shown must come from real product facts.
- The HR product is written "ravoHR" (one word, lowercase r). It is customizable for companies in any country; Sri Lankan EPF, ETF and APIT are built-in rules, not the limit of the product.

## Visual system
- Colour: each product owns one accent. HR `#278642` (dark `#65C94B`), Fuel `#0284C7` (dark `#38BDF8`), POS `#7756D9` (dark `#A78BFA`). Deep ink `#10271D`, body `#566359`, muted `#68736B`, hairline `#E4E9E1` (dark `#1A3D27` / `#1E293B`). Secondary text on coloured surfaces is tinted from that hue, never grey.
- Text shades: accent colours are for fills, borders and large text. For small text use HR `#1E6B34`, Fuel `#0369A1`, POS `#5F41BD`, secondary `#566359`, slate `#475569` (WCAG AA 4.5:1). Minimum text size is 12px (`text-xs`); 11px only inside the sample dashboards.
- Type: Plus Jakarta Sans for everything; JetBrains Mono only for real data (times, IDs, versions).
  - H1 (hero): up to 3.75rem, `tracking-[-0.035em]`, leading ~1.04.
  - H2 (section): `text-3xl sm:text-4xl lg:text-[2.75rem]`, `tracking-tight`, `textWrap: balance`.
  - Body measure 60–75ch. All prices, counts and metrics use `tabular-nums`.
- Surfaces: 1px hairline borders, `rounded-2xl` for cards, `rounded-xl` for controls. Shadows always have a y-offset and soft blur (e.g. `0 20px 40px -20px rgba(39,134,66,.45)`); no zero-offset glow halos, no hard offset shadows.
- Icons: Lucide only, default stroke 2. No emoji or unicode glyphs as icons.
- Do not add new all-caps eyebrow labels above headings, gradient text, or decorative glass. Existing ones are being phased out.

## Motion
- Easing: `var(--ease-out-expo)` = `cubic-bezier(0.16, 1, 0.3, 1)` for entrances and state changes.
- Animate `transform`, `opacity`, `filter` only. Never `transition: all` in new code; list properties.
- One orchestrated moment per surface: the hero entrance (`.hero-enter` with `--d` delays). Sections use the existing once-only scroll reveal (`useScrollReveal` + `.reveal-init/.reveal-visible`).
- Pointer effects (spotlight via `trackPointer` from `src/utils/pointer.ts`, hero parallax) only on `(hover: hover)` devices.
- Seasonal decorations live in `src/components/SeasonalDecor.tsx`, dates in `src/utils/season.ts` (Vesak and Deepavali need new dates each year). Preview in dev with `/?season=new-year|avurudu|vesak|deepavali|none`.
- Counters (`useCountUp`) run once when entering the viewport and show the final value immediately under reduced motion.
- Every looping or ambient animation must stop under `prefers-reduced-motion: reduce` (global override in `index.css`).
- Press feedback: `active:scale-[0.98]` on buttons; arrows nudge `translate-x-1` on hover.

## Accessibility & quality floor
- Visible `:focus-visible` rings (brand green), icon-only buttons need `aria-label`, decorative SVG/divs `aria-hidden`.
- Live-changing text (price picker, counters' final values) must be readable by screen readers.
- Test at 1440, 768 and 390 px: no horizontal overflow, no console errors.
