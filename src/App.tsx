import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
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
import { homeConfig } from '@/config/home'
import { sampleConfig } from '@/config/sample'
import type { LandingConfig } from '@/config/types'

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

function Page({ initialConfig }: { initialConfig: LandingConfig }) {
  const location = useLocation()
  return (
    <ConfigProvider key={location.pathname} initialConfig={initialConfig}>
      <LandingContent />
    </ConfigProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Page initialConfig={homeConfig} />} />
        <Route path="/sample" element={<Page initialConfig={sampleConfig} />} />
      </Routes>
    </BrowserRouter>
  )
}
