import { ConfigProvider, useConfig } from '@/context/ConfigContext'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { Features } from '@/components/sections/Features'
import { Faq } from '@/components/sections/Faq'
import { Pricing } from '@/components/sections/Pricing'
import { QuickStart } from '@/components/sections/QuickStart'
import { FinalCta } from '@/components/sections/FinalCta'
import { FloatingMenu } from '@/components/FloatingMenu/FloatingMenu'
function LandingContent() {
  const { menu } = useConfig()
  const enabled = menu.enabledSections

  return (
    <>
      <Nav />
      <main>
        {enabled.hero && <Hero />}
        {enabled.features && <Features />}
        {enabled.faq && <Faq />}
        {enabled.pricing && <Pricing />}
        {enabled.quickStart && <QuickStart />}
        {enabled.cta && <FinalCta />}
      </main>
      <Footer />
      <FloatingMenu />
    </>
  )
}

export default function App() {
  return (
    <ConfigProvider>
      <LandingContent />
    </ConfigProvider>
  )
}
