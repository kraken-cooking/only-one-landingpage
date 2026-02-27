# Plan: Home features + Layout differentiation

## 1. Home page — "as much features as possible"

**Goal:** Home showcases the template’s full capability; sample (ClipBg) stays as-is.

**Changes to `config/home.ts` only:**
- **Features:** 6 → 10 items (add: URL params, Responsive, Floating menu, Export config).
- **FAQ:** 3 → 6 items (add: Layouts, Theming, Sample page).
- **Pricing:** 1 → 3 tiers (e.g. Free / Pro / Team) so pricing section is fully demonstrated.
- **Quick Start:** Keep 3 tabs with clear copy.
- **Hero:** Keep stats + primary + secondary CTA.

Sample (`config/sample.ts`): no content or section changes.

---

## 2. Differentiate Developer / SaaS / Minimal

**Goal:** Each preset has a clear visual identity so switching in the menu is obvious.

**Approach:** Use existing `html.preset-developer | .preset-saas | .preset-minimal` and add **global utility classes** on section titles and grids so we can target them from `globals.scss` without relying on hashed CSS module names.

**Markup additions (minimal):**
- Section headings: add global class `section-title` (Hero stays with `hero-headline`).
- Features grid wrapper: add `features-grid`.
- Pricing grid wrapper: add `pricing-grid`.
- FAQ list wrapper: add `faq-list`.

**Developer**
- Section label: visible, monospace (current).
- Section title: left border accent (e.g. 3px solid accent), padding-left, mono or strong weight; slightly tighter spacing.
- Hero: uppercase, compact (current).
- Features: 3-col grid; cards with border-left accent, minimal shadow.
- Quick start: terminal feel (darker block, monospace).
- Section padding: slightly tighter than default.

**SaaS**
- Section label: hidden (current).
- Section title: larger, optional thin accent line under title (e.g. `border-bottom` or `::after`).
- Hero: sentence-case, comfortable padding (current).
- Features: current 3-col cards with hover lift and shadow.
- Section padding: default.

**Minimal**
- Section label: hidden (current).
- Section title: larger, lighter weight (600), more margin below.
- Hero: both CTAs visible but can stack; more breathing room.
- Features: **single column** (`.preset-minimal .features-grid` → `grid-template-columns: 1fr`).
- Pricing: **single column** (`.preset-minimal .pricing-grid` → `grid-template-columns: 1fr`).
- FAQ: **single column** (`.preset-minimal .faq-list` → `grid-template-columns: 1fr`).
- Cards: flatter (less or no box-shadow), more whitespace.
- Section padding: 2× (current).

All overrides live in `globals.scss` (and optionally one or two preset-specific rules in section SCSS where needed). No new components.
