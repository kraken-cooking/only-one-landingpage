import type { LandingConfig } from './types'

/** Home page: our product — the landing page theme/template. */
export const homeConfig: LandingConfig = {
  meta: {
    title: 'Only One Landing Page — Config-driven theme for any product',
    description:
      'One template, any product. Switch layout, theme, and content from a single config. Ship your landing page in minutes.',
  },
  theme: {
    preset: 'dark',
    accent: 'violet',
  },
  layout: {
    preset: 'developer',
    enabledSections: {
      hero: true,
      features: true,
      faq: true,
      pricing: true,
      quickStart: true,
      cta: true,
    },
  },
  nav: {
    logoText: 'Only One',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'FAQ', href: '#faq' },
    ],
    cta: { label: 'Get started', href: '#cta' },
  },
  hero: {
    headline: 'ONE TEMPLATE. ANY PRODUCT.',
    subtitle:
      'Config-driven landing page theme. One file controls layout, colors, and copy. Use the floating menu to preview themes and sections—then copy your config and ship.',
    primaryCTA: { label: 'Get started', href: '#cta' },
    secondaryCTA: { label: 'View sample page', href: '/sample' },
    stats: [
      { value: '3', label: 'Layout presets' },
      { value: '6', label: 'Accent colors' },
      { value: '1', label: 'Config file' },
    ],
  },
  features: {
    sectionLabel: '01',
    title: 'What you get',
    items: [
      {
        icon: 'FiZap',
        title: 'Config-driven',
        description:
          'One TypeScript/JSON config drives the whole page. Change content, theme, and sections without touching components.',
      },
      {
        icon: 'FiLayers',
        title: 'Layout presets',
        description:
          'Developer (numbered sections), SaaS (clean), or Minimal. Switch in the floating menu and see it live.',
      },
      {
        icon: 'FiCode',
        title: 'Theme & accent',
        description:
          'Dark, light, or system. Six accent palettes. All via CSS variables—no flash, copy config to keep it.',
      },
      {
        icon: 'FiImage',
        title: 'Section library',
        description:
          'Hero, features, FAQ, pricing, quick start, CTA. Toggle sections on/off. Add your copy in the config.',
      },
      {
        icon: 'FiDownload',
        title: 'Copy config',
        description:
          'Customize in the menu, then Copy Config. Paste into your project and you have a ready-to-ship landing page.',
      },
      {
        icon: 'FiShield',
        title: 'React + SCSS',
        description:
          'Built with React, Vite, and SCSS. Use it as-is or fork and extend. No backend required.',
      },
    ],
  },
  faq: {
    title: 'FAQ',
    items: [
      {
        question: 'What is this?',
        answer:
          'A single landing page template that you configure with one file. Our product is the theme; the sample page (ClipBg) shows how it looks when you plug in your own product content.',
      },
      {
        question: 'How do I use it for my product?',
        answer:
          'Fork or clone the repo. Edit the config (or use the floating menu and Copy Config). Replace the content with your product copy, then build and deploy. No backend needed.',
      },
      {
        question: 'Where is the sample page?',
        answer:
          'Open the floating menu (palette button, bottom-right) and click "View sample page" to see a full example—a background-removal product built with this template.',
      },
    ],
  },
  pricing: {
    monthlyYearlyToggle: false,
    plans: [
      {
        name: 'Template',
        price: 'Free',
        period: '',
        features: [
          'Full source code',
          'Config-driven content',
          'Theme & layout switcher',
          'React + Vite + SCSS',
          'Use for any product',
        ],
        cta: 'Clone & customize',
        highlighted: true,
      },
    ],
  },
  quickStart: {
    title: 'Quick start',
    tabs: [
      {
        label: 'Clone',
        code: 'git clone https://github.com/your-org/only-one-landingpage.git\ncd only-one-landingpage',
      },
      {
        label: 'Install',
        code: 'npm install',
      },
      {
        label: 'Run',
        code: 'npm run dev\n# Edit src/config/default.ts or use the floating menu',
      },
    ],
  },
  finalCta: {
    headline: 'Ship your landing page in minutes.',
    button: { label: 'Get started', href: '#cta' },
    socialProof: 'View the sample page to see it in action',
  },
}
