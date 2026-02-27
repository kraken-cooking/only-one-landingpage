import type { LandingConfig } from './types'

export const defaultConfig: LandingConfig = {
  meta: {
    title: 'Only One Landing Page',
    description: 'Universal config-driven landing page template.',
  },
  theme: {
    preset: 'dark',
    accent: 'indigo',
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
    logoText: 'Logo',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'FAQ', href: '#faq' },
    ],
    cta: { label: 'Get Started', href: '#cta' },
  },
  hero: {
    headline: 'THE PRODUCT THAT ACTUALLY DOES THINGS.',
    subtitle:
      'Your solution that runs locally or in the cloud. It clears your inbox, sends emails, manages your calendar—all from the apps you already use.',
    primaryCTA: { label: 'Get Started', href: '#' },
    secondaryCTA: { label: 'View Docs', href: '#' },
    stats: [
      { value: '50+', label: 'Integrations' },
      { value: '10K+', label: 'Users' },
      { value: '100%', label: 'Open Source' },
    ],
  },
  features: {
    sectionLabel: '01',
    title: 'What It Does',
    items: [
      {
        icon: '💬',
        title: 'Multi-Platform',
        description: 'Control via WhatsApp, Telegram, Discord, or Slack. Use the apps you already love.',
      },
      {
        icon: '🧠',
        title: 'Persistent Memory',
        description: 'Remembers your preferences and context. No more repeating yourself.',
      },
      {
        icon: '🔒',
        title: 'Privacy First',
        description: 'Runs on your machine. Your data never leaves unless you want it to.',
      },
      {
        icon: '🔌',
        title: 'Skills & Plugins',
        description: 'Extend with community skills or build your own. Unlimited customization.',
      },
      {
        icon: '🌐',
        title: 'Browser Control',
        description: 'Auto-fills forms, extracts data, and navigates websites hands-free.',
      },
      {
        icon: '💻',
        title: 'System Access',
        description: 'Read and write files, execute commands, interact with your environment.',
      },
    ],
  },
  faq: {
    title: 'FAQ',
    items: [
      {
        question: 'Is it free?',
        answer:
          'Yes, it\'s open source and free to use. You only pay for API costs if you use cloud services.',
      },
      {
        question: 'Does my data leave my computer?',
        answer:
          'By default, your data stays on your machine. Data is only sent when you explicitly request it.',
      },
      {
        question: 'Can I use it without technical knowledge?',
        answer:
          'Yes! Basic setup takes just a few clicks. Advanced features are there for power users.',
      },
    ],
  },
  pricing: {
    monthlyYearlyToggle: true,
    plans: [
      {
        name: 'Starter',
        price: '$9',
        period: '/month',
        features: ['1 website', '1 team member', '10k monthly events', '3 years data retention'],
        cta: 'Start free trial',
        highlighted: false,
      },
      {
        name: 'Growth',
        price: '$19',
        period: '/month',
        features: ['30 websites', '30 team members', '10k monthly events', '5+ years data retention'],
        cta: 'Start free trial',
        highlighted: true,
      },
    ],
  },
  quickStart: {
    title: 'Quick Start',
    tabs: [
      {
        label: 'npm',
        code: 'npm i -g your-package',
      },
      {
        label: 'curl',
        code: 'curl -fsSL https://example.com/install.sh | bash',
      },
      {
        label: 'macOS',
        code: '# Download from releases',
      },
    ],
  },
  finalCta: {
    headline: 'Ready to get started?',
    button: { label: 'Get Started', href: '#' },
    socialProof: 'Loved by 14,580 users',
  },
}
