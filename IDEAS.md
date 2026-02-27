# IDEAS.md — Universal Landing Page Template

Research based on: [clawd-bot.com](https://clawd-bot.com/) and [datafa.st](http://datafa.st/)

---

## 1. Core Concept

A single, flexible landing page template that can be configured for **any project** — SaaS product, open-source tool, developer utility, agency, portfolio, etc. The user picks a layout preset, color scheme, and content via a **floating control menu** that allows real-time switching.

---

## 2. Floating Control Menu (Live Customizer)

A persistent floating panel (bottom-right corner, collapsible) that allows visitors or site owners to switch between options in real time.

### Menu Controls

| Control | Options |
|---------|---------|
| **Layout Preset** | "Developer Tool" (Clawd style), "SaaS Product" (DataFast style), "Minimal" |
| **Color Scheme** | Dark, Light, System (auto), Custom brand colors |
| **Accent Color** | Picker or preset swatches (blue, green, purple, orange, red, teal) |
| **Font Pairing** | Inter + Mono, Geist + Geist Mono, Plus Jakarta Sans + JetBrains Mono |
| **Section Visibility** | Toggle individual sections on/off |
| **Section Order** | Drag to reorder sections |
| **Density** | Compact, Default, Spacious |

### Implementation Notes

- Use CSS custom properties (`--color-primary`, `--color-bg`, `--color-text`, etc.) for instant theme switching
- Store user preference in `localStorage`
- Provide a "Copy Config" button that exports a JSON config object
- Animate transitions between themes (smooth 300ms color/background transitions)

---

## 3. Color Schemes

### Dark Theme (inspired by Clawd Bot)

```
--bg-primary:      #0a0a0a
--bg-secondary:    #111111
--bg-card:         #1a1a1a
--bg-card-hover:   #222222
--border:          #2a2a2a
--text-primary:    #f5f5f5
--text-secondary:  #a0a0a0
--text-muted:      #666666
--accent:          #6366f1  (indigo)
--accent-hover:    #818cf8
--success:         #22c55e
--gradient-hero:   linear-gradient(135deg, #0a0a0a 0%, #1a1028 100%)
```

### Light Theme (inspired by DataFast)

```
--bg-primary:      #ffffff
--bg-secondary:    #f8f9fa
--bg-card:         #ffffff
--bg-card-hover:   #f0f0f0
--border:          #e5e7eb
--text-primary:    #111827
--text-secondary:  #4b5563
--text-muted:      #9ca3af
--accent:          #6366f1  (indigo)
--accent-hover:    #4f46e5
--success:         #16a34a
--gradient-hero:   linear-gradient(135deg, #ffffff 0%, #eef2ff 100%)
```

### Additional Accent Palettes

- **Ocean**: `#0ea5e9` (sky blue)
- **Emerald**: `#10b981`
- **Amber**: `#f59e0b`
- **Rose**: `#f43f5e`
- **Violet**: `#8b5cf6`
- **Coral**: `#ff6b6b` (used by Clawd)

---

## 4. Layout Presets

### Preset A: "Developer Tool" (Clawd Bot style)

- Numbered sections (`01`, `02`, `03`, etc.) with monospaced labels
- Hero with bold uppercase tagline, emoji/mascot accent, terminal-style feel
- Feature grid: 2×3 or 3×2 card grid with emoji icons
- Use cases: cards with inline code/command examples
- Integration badges grouped by category
- Tabbed code installation (npm, curl, macOS app)
- Dark-first aesthetic

### Preset B: "SaaS Product" (DataFast style)

- Clean, airy sections without numbered labels
- Hero with strong value proposition, single CTA, social proof counter
- Interactive demo embed / screenshot section
- "How it works" 3-step flow (numbered steps, not section numbers)
- Testimonial cards with avatar, name, product link
- Feature showcase with alternating left-right layout + live demo links
- Pricing table with monthly/yearly toggle and slider for usage tiers
- Founder personal story section
- Comparison section ("How is it better than X?")
- Light-first aesthetic

### Preset C: "Minimal"

- Single-column, content-focused
- Large typography, generous whitespace
- No grids — stacked sections
- Best for portfolios, blogs, or simple product pages

---

## 5. Section Library (Mix & Match)

Every section is an independent component. Users can enable/disable and reorder them.

### 5.1 Hero Section

**Variants:**

| Variant | Description |
|---------|-------------|
| **Hero A — Bold Statement** | Large uppercase headline, subtitle paragraph, 2 CTA buttons (primary + ghost), stats row below (e.g., "50+ Integrations · 10K+ Users · 100% Open Source") |
| **Hero B — Value Prop** | Sentence-case headline focused on benefit, single CTA, social proof with avatar stack + user count, optional interactive demo embed below |
| **Hero C — Split** | Left: text content + CTAs. Right: product screenshot, terminal mockup, or animated illustration |

**Content fields:** headline, subtitle, primaryCTA (text + url), secondaryCTA (text + url), stats[]

### 5.2 Social Proof Bar

- Horizontal row of logos (grayscale, colored on hover)
- Or: avatar stack with "Loved by X users"
- Or: stat counters with animated count-up

### 5.3 Features Section

**Variants:**

| Variant | Description |
|---------|-------------|
| **Grid** | 2×3 or 3×2 cards with icon (emoji or SVG), title, description. Hover effect: subtle lift + border glow |
| **Alternating** | Left-right alternating blocks with image/screenshot on one side, text on the other |
| **List** | Vertical list with icon + title + description per row |

**Content fields per feature:** icon, title, description, link (optional)

### 5.4 Use Cases / Examples Section

- Cards showing scenario title, description, and an example command/quote in a code-style block
- Or: tabs/accordion switching between use cases
- Inspired by Clawd's chat-command examples (`"Hey, summarize my unread emails"`)

### 5.5 How It Works (Steps)

- 3-step horizontal flow with numbered circles and connecting lines
- Each step: number, title, description
- Inspired by DataFast's simple 3-step onboarding
- Optional: animated step-by-step reveal on scroll

### 5.6 Integrations / Ecosystem

- Categorized groups (e.g., "Chat Platforms", "AI Models", "Productivity")
- Pill/badge style with logo + name
- Or: logo grid with tooltips
- Optional: "View All Integrations" CTA link

### 5.7 Testimonials

**Variants:**

| Variant | Description |
|---------|-------------|
| **Cards** | Quote, author name, author role/product, avatar. Arranged in masonry or 3-column grid |
| **Marquee** | Infinite horizontal scroll of testimonial cards |
| **Featured** | Single large testimonial with photo, rotating on interval |

### 5.8 Pricing Section

- Toggle: Monthly / Yearly (with "2 months free" badge on yearly)
- Usage slider (10K, 100K, 1M+ events)
- 2-3 tier cards: plan name, price, feature list with checkmarks, CTA button
- Highlight "popular" tier with accent border/badge
- Inspired by DataFast's clean pricing layout

### 5.9 FAQ Section

- Accordion style (click to expand)
- 2-column layout on desktop, single column on mobile
- Inspired by both sites' FAQ patterns

### 5.10 Quick Start / Installation

- Tabbed code blocks (e.g., npm, curl, Docker, macOS app)
- Copy-to-clipboard button on each code block
- Inspired by Clawd's multi-method install section

### 5.11 Founder / About Story

- Personal photo/avatar
- Casual, first-person narrative
- Credibility markers (e.g., "built 24 startups", "earned $2M+")
- Links to social media
- Inspired by DataFast's Marc section

### 5.12 Changelog / Updates

- Latest release card with date, title, description
- "Watch Video" or "Read More" link
- "All changelogs" link
- Inspired by DataFast's changelog teaser

### 5.13 Comparison Section

- "How is it better than X?" heading
- Side-by-side table or feature comparison checkmarks
- Inspired by DataFast's comparison block

### 5.14 Final CTA Section

- Repeated headline + CTA button
- Social proof counter
- Full-width background with gradient or accent color
- Both sites use this pattern to close the page

---

## 6. Shared Design Patterns

### Navigation

- **Sticky header** with logo, nav links, and CTA button
- Transparent on hero, solid background on scroll
- Mobile: hamburger menu with slide-in drawer
- Optional: progress indicator showing current section

### Typography Scale

```
--font-display:    'Plus Jakarta Sans', 'Inter', system-ui
--font-body:       'Inter', system-ui
--font-mono:       'JetBrains Mono', 'Fira Code', monospace

--text-hero:       4rem / 4.5rem (clamp: 2.5rem → 4.5rem)
--text-section:    2.5rem / 3rem
--text-card-title: 1.25rem / 1.5rem
--text-body:       1rem / 1.5rem
--text-small:      0.875rem / 1.25rem
--text-badge:      0.75rem / 1rem
```

### Spacing System (8px base)

```
--space-xs:  0.25rem   (4px)
--space-sm:  0.5rem    (8px)
--space-md:  1rem      (16px)
--space-lg:  1.5rem    (24px)
--space-xl:  2rem      (32px)
--space-2xl: 3rem      (48px)
--space-3xl: 4rem      (64px)
--section-y: 6rem      (96px)  — vertical padding for sections
```

### Border Radius

```
--radius-sm:   0.375rem  (6px)
--radius-md:   0.5rem    (8px)
--radius-lg:   0.75rem   (12px)
--radius-xl:   1rem      (16px)
--radius-full: 9999px    (pills/circles)
```

### Animations & Micro-interactions

- **Scroll reveal**: sections fade-in + slide-up on viewport entry (IntersectionObserver)
- **Hover effects**: cards lift 2-4px with subtle shadow increase
- **Button hover**: slight scale(1.02) + background shift
- **Counter animation**: numbers count up when stat bar enters viewport
- **Theme transition**: 300ms ease on `background-color`, `color`, `border-color`
- **Code block**: typing animation on hero command (optional)
- **Testimonial marquee**: smooth infinite scroll, pause on hover

### Icons

- Use **Lucide Icons** (open-source, consistent, works well at small sizes)
- Alternatively: emoji icons for a more casual/dev-tool feel (Clawd approach)
- Icon size: 24px inline, 32-40px in feature cards

### Images & Media

- Product screenshots in browser/device mockup frames
- Gradient mesh or subtle noise texture backgrounds
- Avatar images for testimonials (40px circles)
- Logo sprites for integrations (grayscale → color on hover)
- Optional: Lottie animations for hero illustrations

---

## 7. Responsive Breakpoints

```
--bp-sm:   640px
--bp-md:   768px
--bp-lg:   1024px
--bp-xl:   1280px
--bp-2xl:  1536px
```

- Max content width: `1200px` (centered)
- Feature grids: 3 cols → 2 cols → 1 col
- Hero: stack vertically on mobile
- Floating menu: collapses to a small FAB on mobile

---

## 8. Tech Stack Recommendation

| Layer | Choice | Reason |
|-------|--------|--------|
| Framework | **Next.js 15 (App Router)** or **Astro** | SSG-friendly, fast, great DX |
| Styling | **Tailwind CSS v4** | Utility-first, easy theming with CSS vars |
| Components | **Headless UI** or **Radix** | Accessible primitives for accordion, tabs, toggles |
| Animations | **Framer Motion** or **CSS only** | Scroll reveals, theme transitions |
| Icons | **Lucide React** | Consistent, lightweight |
| Fonts | **Next Font** / self-hosted | Performance-optimized loading |
| Deployment | **Vercel** or **Cloudflare Pages** | Edge-fast, free tier |

---

## 9. Config-Driven Architecture

The entire page should be driven by a single config object:

```ts
interface LandingConfig {
  meta: {
    title: string
    description: string
    favicon: string
    ogImage: string
  }
  theme: {
    preset: 'dark' | 'light' | 'system'
    accentColor: string
    fontPairing: 'inter' | 'geist' | 'jakarta'
    density: 'compact' | 'default' | 'spacious'
    borderRadius: 'sharp' | 'rounded' | 'pill'
  }
  layout: {
    preset: 'developer' | 'saas' | 'minimal'
    sectionOrder: string[]
    enabledSections: Record<string, boolean>
  }
  nav: {
    logo: { text?: string; image?: string }
    links: { label: string; href: string }[]
    cta: { label: string; href: string }
  }
  hero: {
    variant: 'bold' | 'value-prop' | 'split'
    headline: string
    subtitle: string
    primaryCTA: { label: string; href: string }
    secondaryCTA?: { label: string; href: string }
    stats?: { value: string; label: string }[]
    image?: string
  }
  features: {
    variant: 'grid' | 'alternating' | 'list'
    sectionLabel?: string
    title: string
    items: {
      icon: string
      title: string
      description: string
      link?: string
    }[]
  }
  useCases?: { /* ... */ }
  howItWorks?: { /* ... */ }
  integrations?: { /* ... */ }
  testimonials?: { /* ... */ }
  pricing?: { /* ... */ }
  faq?: { /* ... */ }
  quickStart?: { /* ... */ }
  founder?: { /* ... */ }
  changelog?: { /* ... */ }
  comparison?: { /* ... */ }
  finalCTA?: { /* ... */ }
}
```

---

## 10. Key Takeaways from Research

| Pattern | Clawd Bot | DataFast | Our Template |
|---------|-----------|----------|--------------|
| **Tone** | Developer/hacker, playful | Founder/business, professional | Configurable via content |
| **Hero** | Bold uppercase + mascot | Benefit-driven + social proof | Both variants available |
| **Sections** | Numbered (01, 02...) | Unlabeled, clean | Toggle numbered labels |
| **Code blocks** | Tabbed install commands | Minimal code | Tabbed code section available |
| **Social proof** | Stats bar | Avatar stack + count + testimonials | All three options |
| **Pricing** | None (open source) | Tiered + toggle | Full pricing section |
| **Personal touch** | Mascot/emoji | Founder story | Both approaches |
| **CTA strategy** | Top + bottom | Repeated throughout | Configurable frequency |
| **Dark/Light** | Dark only | Light only | Both + auto-switch |

---

## 11. Floating Menu UX Details

### Appearance

- Small circular FAB (floating action button) in bottom-right, with a paint palette or settings icon
- Click to expand into a panel (~320px wide, max 80vh tall, scrollable)
- Semi-transparent backdrop blur background
- Close on outside click or ESC

### Panel Sections

1. **Theme** — Dark / Light / System toggle (3-way switch)
2. **Accent** — Color swatches (6-8 preset colors) + custom hex input
3. **Layout** — Radio cards showing thumbnail previews of each preset
4. **Font** — Dropdown with font pairing names + live preview text
5. **Sections** — Checklist of all sections with drag handles for reorder
6. **Density** — Compact / Default / Spacious slider
7. **Export** — "Copy Config JSON" button, "Reset to Default" button

### Persistence

- All selections stored in `localStorage` under key `landing-config`
- URL query params override for sharing specific configs (e.g., `?theme=dark&accent=emerald`)
- Config exportable as JSON for embedding in project source

---

## 12. Content Placeholder Strategy

Each section ships with realistic placeholder content so the template looks polished out of the box:

- **Hero headline**: "The [noun] that actually [verb]." / "Revenue-first [noun]"
- **Feature titles**: Generic but specific-sounding (e.g., "Multi-Platform Support", "Real-Time Analytics")
- **Testimonials**: Use placeholder names, realistic-looking quotes
- **Stats**: "10K+ Users", "50+ Integrations", "99.9% Uptime"
- **Pricing**: $9 / $19 / $49 tier structure
- **FAQ**: Common questions about pricing, data, setup, compliance

All placeholders clearly marked in config as `// Replace with your content`.
