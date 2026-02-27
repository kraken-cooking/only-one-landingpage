import { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useConfig } from '@/context/ConfigContext'
import { ROUTES } from '@/config/routes'
import { Palette, X } from 'lucide-react'
import type { ThemePreset, AccentPreset, LayoutPreset } from '@/config/types'
import { SECTION_IDS } from '@/config/types'
import styles from './FloatingMenu.module.scss'

const THEMES: { value: ThemePreset; label: string }[] = [
  { value: 'dark', label: 'Dark' },
  { value: 'light', label: 'Light' },
  { value: 'system', label: 'System' },
]

const ACCENTS: { value: AccentPreset; color: string }[] = [
  { value: 'indigo', color: '#6366f1' },
  { value: 'ocean', color: '#0ea5e9' },
  { value: 'emerald', color: '#10b981' },
  { value: 'amber', color: '#f59e0b' },
  { value: 'rose', color: '#f43f5e' },
  { value: 'violet', color: '#8b5cf6' },
]

const LAYOUTS: { value: LayoutPreset; label: string }[] = [
  { value: 'developer', label: 'Developer' },
  { value: 'saas', label: 'SaaS' },
  { value: 'minimal', label: 'Minimal' },
]

const SECTION_LABELS: Record<string, string> = {
  hero: 'Hero',
  features: 'Features',
  faq: 'FAQ',
  pricing: 'Pricing',
  quickStart: 'Quick Start',
  cta: 'Final CTA',
}

export function FloatingMenu() {
  const {
    menu,
    setTheme,
    setAccent,
    setLayout,
    setSectionEnabled,
    copyConfig,
    resetMenu,
  } = useConfig()
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const isSample = location.pathname === ROUTES.sample

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    if (open) {
      document.addEventListener('click', handleClickOutside)
      document.addEventListener('keydown', handleEscape)
    }
    return () => {
      document.removeEventListener('click', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  return (
    <div className={styles.wrap} ref={panelRef}>
      <button
        type="button"
        className={styles.fab}
        onClick={() => setOpen((o) => !o)}
        aria-label="Open theme menu"
        aria-expanded={open}
      >
        <Palette size={24} />
      </button>

      {open && (
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Customize</span>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>

          <div className={styles.section}>
            <span className={styles.label}>Theme</span>
            <div className={styles.themeRow}>
              {THEMES.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  className={styles.themeBtn}
                  data-active={menu.theme === t.value}
                  onClick={() => setTheme(t.value)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.section}>
            <span className={styles.label}>Accent</span>
            <div className={styles.accentRow}>
              {ACCENTS.map((a) => (
                <button
                  key={a.value}
                  type="button"
                  className={styles.accentSwatch}
                  style={{ backgroundColor: a.color }}
                  title={a.value}
                  data-active={menu.accent === a.value}
                  onClick={() => setAccent(a.value)}
                />
              ))}
            </div>
          </div>

          <div className={styles.section}>
            <span className={styles.label}>Layout</span>
            <div className={styles.layoutRow}>
              {LAYOUTS.map((l) => (
                <button
                  key={l.value}
                  type="button"
                  className={styles.layoutBtn}
                  data-active={menu.layout === l.value}
                  onClick={() => setLayout(l.value)}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.section}>
            <span className={styles.label}>Sections</span>
            <div className={styles.checkList}>
              {SECTION_IDS.map((id) => (
                <label key={id} className={styles.checkItem}>
                  <input
                    type="checkbox"
                    checked={menu.enabledSections[id] ?? true}
                    onChange={(e) => setSectionEnabled(id, e.target.checked)}
                  />
                  <span>{SECTION_LABELS[id] ?? id}</span>
                </label>
              ))}
            </div>
          </div>

          <div className={styles.navLink}>
            {isSample ? (
              <Link to={ROUTES.home} className={styles.sampleLink}>
                Back to home
              </Link>
            ) : (
              <Link to={ROUTES.sample} className={styles.sampleLink}>
                View sample page
              </Link>
            )}
          </div>

          <div className={styles.actions}>
            <button type="button" className={styles.copyBtn} onClick={copyConfig}>
              Copy Config
            </button>
            <button type="button" className={styles.resetBtn} onClick={resetMenu}>
              Reset
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
