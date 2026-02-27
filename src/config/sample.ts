import type { LandingConfig } from './types'

/** Sample page: ClipBg (background remove) — reference for users building their product with this template. */
export const sampleConfig: LandingConfig = {
  meta: {
    title: 'ClipBg — Remove Image Backgrounds in One Click',
    description:
      'AI-powered background removal for product photos, portraits, and creatives. Instant, HD export. Free tier available.',
  },
  theme: {
    preset: 'light',
    accent: 'ocean',
  },
  layout: {
    preset: 'saas',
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
    logoText: 'ClipBg',
    logoIcon: 'MdOutlineAutoFixHigh',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'FAQ', href: '#faq' },
    ],
    cta: { label: 'Try free', href: '#cta' },
  },
  hero: {
    headline: 'Clean product photos. Zero effort.',
    subtitle:
      'Remove backgrounds from any image in one click. Built for e‑commerce, marketplaces, and creators. Export in HD, transparent PNG, or use our API for batch processing.',
    primaryCTA: { label: 'Try free — 5 images', href: '#cta' },
    secondaryCTA: { label: 'See how it works', href: '#features' },
    stats: [
      { value: '10M+', label: 'Images processed' },
      { value: '50K+', label: 'Creators' },
      { value: '99.9%', label: 'Accuracy' },
    ],
  },
  features: {
    title: 'Why ClipBg',
    items: [
      {
        icon: 'FiZap',
        title: 'One-click remove',
        description:
          'Upload or paste an image. Our AI detects the subject and removes the background in seconds. No manual brushing.',
      },
      {
        icon: 'FiLayers',
        title: 'Batch processing',
        description:
          'Process hundreds of product photos at once. Perfect for catalogs, marketplaces, and seasonal uploads.',
      },
      {
        icon: 'FiCode',
        title: 'API for developers',
        description:
          'Integrate background removal into your app. REST API with webhooks, usage-based pricing, and SDKs.',
      },
      {
        icon: 'FiImage',
        title: 'HD export',
        description:
          'Export in full resolution. Transparent PNG, white or custom background. No compression on paid plans.',
      },
      {
        icon: 'FiDownload',
        title: 'No signup to start',
        description:
          'Try 5 images free, no card required. Create an account to save presets and unlock batch & API.',
      },
      {
        icon: 'FiShield',
        title: 'Privacy first',
        description:
          "Your images are processed securely. We don't train on your data. Delete anytime from the dashboard.",
      },
    ],
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      {
        question: 'Is there a free tier?',
        answer:
          'Yes. You can remove the background from 5 images per month without signing up. With a free account you get 20 images/month. Paid plans start at $9/month for 200 images.',
      },
      {
        question: 'How accurate is the AI?',
        answer:
          'ClipBg achieves 99.9%+ accuracy on people, products, and common objects. Fine details like hair and fur are preserved. You can refine edges in the editor if needed.',
      },
      {
        question: 'What file formats are supported?',
        answer:
          'Upload JPG, PNG, WebP, or HEIC up to 25MB. Export as PNG (transparent or with background), JPG, or WebP. API also supports base64 input/output.',
      },
      {
        question: 'Can I use the API in my app?',
        answer:
          'Yes. We offer a REST API with usage-based pricing. Use it for batch processing, automated workflows, or inside your SaaS. Documentation and SDKs are available for Node, Python, and cURL.',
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
        priceYearly: '$90',
        periodYearly: '/year',
        features: [
          '200 images/month',
          'HD export (4K)',
          'Transparent PNG & JPG',
          '1 user',
          'Email support',
        ],
        cta: 'Start free trial',
        highlighted: false,
      },
      {
        name: 'Pro',
        price: '$29',
        period: '/month',
        priceYearly: '$290',
        periodYearly: '/year',
        features: [
          '2,000 images/month',
          'Batch upload (50 at once)',
          'API access',
          '5 users',
          'Priority support',
        ],
        cta: 'Start free trial',
        highlighted: true,
      },
      {
        name: 'Business',
        price: '$99',
        period: '/month',
        priceYearly: '$990',
        periodYearly: '/year',
        features: [
          '10,000 images/month',
          'Unlimited batch',
          'API + webhooks',
          'Unlimited users',
          'Dedicated support',
        ],
        cta: 'Contact sales',
        highlighted: false,
      },
    ],
  },
  quickStart: {
    title: 'Try it in 30 seconds',
    tabs: [
      {
        label: 'Upload',
        code: '1. Go to app.clipbg.com\n2. Drag & drop an image or paste from clipboard\n3. Download your image with background removed',
      },
      {
        label: 'API (curl)',
        code: 'curl -X POST https://api.clipbg.com/v1/remove \\\n  -H "Authorization: Bearer YOUR_API_KEY" \\\n  -F "image=@product.jpg" \\\n  -o result.png',
      },
      {
        label: 'Node.js',
        code: 'const ClipBg = require("@clipbg/sdk");\nconst client = new ClipBg({ apiKey: process.env.CLIPBG_KEY });\nconst result = await client.remove("product.jpg");',
      },
    ],
  },
  finalCta: {
    headline: 'Remove your first background in under a minute.',
    button: { label: 'Try free — no signup', href: '#cta' },
    socialProof: 'Trusted by 50,000+ creators and teams',
  },
}
