export type ThemePreset = 'dark' | 'light' | 'system'
export type AccentPreset = 'indigo' | 'ocean' | 'emerald' | 'amber' | 'rose' | 'violet'
export type LayoutPreset = 'developer' | 'saas' | 'minimal'

export interface LandingConfig {
  meta: {
    title: string
    description: string
  }
  theme: {
    preset: ThemePreset
    accent: AccentPreset
  }
  layout: {
    preset: LayoutPreset
    enabledSections: Record<string, boolean>
  }
  nav: {
    logoText: string
    logoIcon?: string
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
  faq?: {
    title: string
    items: { question: string; answer: string }[]
  }
  pricing?: {
    monthlyYearlyToggle: boolean
    plans: {
      name: string
      price: string
      period: string
      priceYearly?: string
      periodYearly?: string
      features: string[]
      cta: string
      highlighted?: boolean
    }[]
  }
  quickStart?: {
    title: string
    tabs: { label: string; code: string }[]
  }
  finalCta: {
    headline: string
    button: { label: string; href: string }
    socialProof?: string
  }
}

export const SECTION_IDS = [
  'hero',
  'features',
  'faq',
  'pricing',
  'quickStart',
  'cta',
] as const

export type SectionId = (typeof SECTION_IDS)[number]
