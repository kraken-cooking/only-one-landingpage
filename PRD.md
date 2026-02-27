# PRD — Universal Landing Page Template

**Version:** 0.1  
**Source:** IDEAS.md (research)  
**Focus:** Quick development, main features only. No testing or deployment in scope.

---

## 1. Overview

### 1.1 Goal

Ship a **single config-driven landing page** that any project can use. Content, layout, and theme are controlled by one config + a **floating control menu** for live switching. Developer gets a working page fast; site owner can preview themes/layouts without touching code.

### 1.2 Success Criteria

- One config file (or JSON) drives the entire page.
- Floating menu allows switching theme, accent, layout preset, and section visibility in real time.
- All content is placeholder-ready; swapping config = new project.

### 1.3 Out of Scope (this PRD)

- Automated testing (unit, e2e).
- CI/CD, deployment pipelines, hosting setup.
- Backend, auth, or API.
- Multi-page site (only single landing page).

---

## 2. Scope

### 2.1 In Scope

| Item | Description |
|------|-------------|
| Config schema | Single TypeScript/JSON config for meta, theme, layout, nav, and all section content. |
| Design tokens | CSS custom properties for colors, spacing, typography, radius (see IDEAS §3, §6). |
| Layout presets | Developer / SaaS / Minimal — affect section labels, hero style, density. |
| Floating menu | FAB → panel: theme (dark/light/system), accent swatches, layout preset, section toggles, Copy Config, Reset. |
| Core sections | Hero, Features, CTA — must ship. Others as priority order below. |
| Responsive | Mobile-first; breakpoints per IDEAS §7. |
| Persistence | `localStorage` for menu choices; optional URL params for shared config. |

### 2.2 Out of Scope (for quick dev)

- Section **reorder** (drag-and-drop) — fixed order from config is enough for v1.
- Custom **accent hex input** — preset swatches only.
- **Font pairing** selector in menu — single font stack is enough.
- **Density** control — default only.
- Animations beyond basic theme transition (e.g. no scroll reveal, no count-up) for v1.
- All section variants (e.g. only one Hero variant and one Features variant initially).

---

## 3. User Personas

| Persona | Need |
|---------|------|
| **Developer** | Clone repo, edit one config file, run dev server. See result. Change theme/layout via floating menu to demo. |
| **Site owner / founder** | Share link with `?theme=light&accent=emerald` so others see preferred look. Use “Copy Config” to hand off to dev. |

---

## 4. Feature List (Prioritized)

### P0 — Must Have (ship first)

| ID | Feature | Description |
|----|---------|-------------|
| F1 | **Config schema + default config** | Single source of truth. Types (TS interface) + one `defaultConfig` with placeholder content for all sections we build. |
| F2 | **Design tokens (theming)** | CSS vars for dark/light + 6 accent presets. Token set per IDEAS §3. Apply to `:root`, switch by changing class or data-attr on `<html>`. |
| F3 | **Layout: shell** | Sticky nav (logo, links, CTA), max-width content area, footer. Nav and footer content from config. |
| F4 | **Hero section** | One variant: headline, subtitle, primary CTA, optional secondary CTA, optional stats row. Layout preset only changes styling (e.g. uppercase vs sentence-case). |
| F5 | **Features section** | One variant: grid of cards (icon, title, description). Data from config. |
| F6 | **Final CTA section** | Headline + button + optional “Loved by X users”. |
| F7 | **Floating menu** | FAB (bottom-right) → panel with: Theme (Dark / Light / System), Accent (6 swatches), Layout preset (Developer / SaaS / Minimal), Section toggles (show/hide), “Copy Config”, “Reset”. Persist in `localStorage`. |

### P1 — Should Have (next)

| ID | Feature | Description |
|----|---------|-------------|
| F8 | **FAQ section** | Accordion; items from config. |
| F9 | **Pricing section** | 2–3 tiers, monthly/yearly toggle, feature list, CTA per tier. Data from config. |
| F10 | **Quick Start / Install section** | Tabs (e.g. npm, curl); code blocks with copy button. Content from config. |
| F11 | **URL config override** | Read `?theme=`, `?accent=`, `?layout=` and apply on load; optional merge with `localStorage`. |

### P2 — Nice to Have (if time)

| ID | Feature | Description |
|----|---------|-------------|
| F12 | Testimonials section (cards only). | |
| F13 | How it works (3 steps). | |
| F14 | Use cases section (cards + code-style quote). | |
| F15 | Integrations (pill/badge grid by category). | |

---

## 5. Technical Approach

### 5.1 Stack (align with IDEAS §8)

- **Framework:** Next.js 15 (App Router) or Astro. Choose one; keep single page.
- **Styling:** Tailwind CSS. Use CSS custom properties for theme; Tailwind for layout/spacing.
- **Components:** React (if Next) or Astro components. Headless UI or Radix only where needed (accordion, tabs).
- **Icons:** Lucide. No asset pipeline for custom icons in v1.
- **Fonts:** Single pairing (e.g. Inter + JetBrains Mono) via next/font or link.

### 5.2 Config Flow

1. **Default config** in code: `src/config/default.ts` (or `.json` + import).
2. **Runtime:** Page reads config; floating menu updates theme/layout/section visibility in state; state writes to CSS vars and conditional section render. On “Copy Config”, serialize current effective config (default + menu overrides) to JSON.
3. **Optional:** Load config from JSON file or env (e.g. `CONFIG_PATH`) so one repo can serve multiple “sites” later. Not required for v1.

### 5.3 File Structure (suggestion)

```
src/
  app/                    # or pages/
    layout.tsx
    page.tsx              # single landing page
  components/
    layout/
      Nav.tsx
      Footer.tsx
    sections/
      Hero.tsx
      Features.tsx
      Cta.tsx
      Faq.tsx
      Pricing.tsx
      QuickStart.tsx
    FloatingMenu/
      FloatingMenu.tsx
      ThemeSwitch.tsx
      AccentSwatch.tsx
      SectionToggles.tsx
  config/
    default.ts            # default config + type
    types.ts              # LandingConfig interface
  styles/
    tokens.css            # CSS custom properties per theme
    globals.css
  lib/
    theme.ts              # apply theme to DOM, read from URL/localStorage
```

---

## 6. Config Schema (Minimal for P0)

Reference: IDEAS §9. Below is the subset needed for P0+P1.

```ts
// config/types.ts — minimal for quick dev

export interface LandingConfig {
  meta: {
    title: string
    description: string
  }
  theme: {
    preset: 'dark' | 'light' | 'system'
    accent: 'indigo' | 'ocean' | 'emerald' | 'amber' | 'rose' | 'violet'
  }
  layout: {
    preset: 'developer' | 'saas' | 'minimal'
    enabledSections: Record<string, boolean>  // hero, features, faq, pricing, quickStart, cta
  }
  nav: {
    logoText: string
    links: { label: string; href: string }[]
    cta: { label: string; href: string }
  }
  hero: {
    headline: string
    subtitle: string
    primaryCTA: { label: string; href: string }
    secondaryCTA?: { label: string; href: string }
    stats?: { value: string; label: string }[]
  }
  features: {
    sectionLabel?: string
    title: string
    items: { icon: string; title: string; description: string }[]
  }
  faq?: { title: string; items: { question: string; answer: string }[] }
  pricing?: {
    monthlyYearlyToggle: boolean
    plans: { name: string; price: string; period: string; features: string[]; cta: string; highlighted?: boolean }[]
  }
  quickStart?: { title: string; tabs: { label: string; code: string }[] }
  finalCta: {
    headline: string
    button: { label: string; href: string }
    socialProof?: string
  }
}
```

Default config: populate all fields with placeholders (see IDEAS §12). Use same structure in “Copy Config” output.

---

## 7. Layout Presets (Behavior)

| Preset | Effect (quick spec for dev) |
|--------|-----------------------------|
| **Developer** | Hero: uppercase headline, monospace section labels (e.g. “01 What it does”). Default dark. |
| **SaaS** | Hero: sentence-case, no section numbers. Lighter, more padding. Default light. |
| **Minimal** | Single column, no section labels, more whitespace. |

Implementation: preset drives a data-attribute or class on a wrapper (e.g. `data-preset="developer"`). CSS or Tailwind applies typography and spacing per preset.

---

## 8. Floating Menu — Acceptance Criteria

- [ ] FAB visible bottom-right; one click opens panel, another click or outside click closes.
- [ ] Theme: three options (Dark, Light, System). System uses `prefers-color-scheme`.
- [ ] Accent: 6 swatches; selecting one updates `--color-accent` (and hover) globally.
- [ ] Layout: three options; selecting one updates layout preset and re-renders page accordingly.
- [ ] Sections: list of section IDs with checkboxes; unchecked section is not rendered.
- [ ] “Copy Config”: copies to clipboard a JSON string of the current effective config (default + menu overrides).
- [ ] “Reset”: clears `localStorage` and reapplies default config.
- [ ] On load: read `localStorage` first; then apply `?theme=`, `?accent=`, `?layout=` if present (override storage for that session or persist — team choice).

---

## 9. Section Acceptance Criteria (P0)

- **Hero:** Renders headline, subtitle, primary CTA, optional secondary CTA, optional stats. Respects layout preset for style.
- **Features:** Renders a responsive grid from `config.features.items`; each card: icon, title, description.
- **Final CTA:** Renders headline, one button, optional social proof text. Full-width block.

All sections receive `config` (or slice) and optional `layoutPreset`; no direct API or global state except theme/layout from menu.

---

## 10. Phases (Quick Dev)

| Phase | Goal | Deliverables |
|-------|------|--------------|
| **Phase 1** | Config + theme + shell + one section | F1, F2, F3, F4, F7 (menu with theme + accent + layout + section toggles + copy/reset). Single page with Hero only; menu works. |
| **Phase 2** | Full P0 page | F5, F6. Features + Final CTA; all section toggles wired. Default config complete. |
| **Phase 3** | P1 sections | F8, F9, F10, F11. FAQ, Pricing, Quick Start; URL override. |
| **Phase 4** | P2 (optional) | F12–F15. Testimonials, How it works, Use cases, Integrations. |

---

## 11. Definition of Done (per feature)

- Implemented per PRD and IDEAS where referenced.
- Uses shared config and design tokens; no hardcoded content or colors in components.
- Responsive: usable on 360px and 1280px width.
- Accessible: focus states, semantic HTML, one CTA per section clear.

No test coverage or deployment checklist required for this PRD.

---

## 12. References

- **IDEAS.md** — Research, full section list, design tokens, full config idea.
- **Clawd Bot:** https://clawd-bot.com/
- **DataFast:** http://datafa.st/
