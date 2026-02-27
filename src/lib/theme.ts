import type { ThemePreset, AccentPreset, LayoutPreset } from '@/config/types'

const STORAGE_KEY = 'landing-config'

export interface MenuState {
  theme: ThemePreset
  accent: AccentPreset
  layout: LayoutPreset
  enabledSections: Record<string, boolean>
}

export interface MenuStateDefaults {
  theme?: ThemePreset
  accent?: AccentPreset
  layout?: LayoutPreset
}

export function getInitialMenuState(
  defaultSections: Record<string, boolean>,
  defaults?: MenuStateDefaults
): MenuState {
  const fallbackTheme = defaults?.theme ?? 'dark'
  const fallbackAccent = defaults?.accent ?? 'indigo'
  const fallbackLayout = defaults?.layout ?? 'developer'

  if (typeof window === 'undefined') {
    return {
      theme: fallbackTheme,
      accent: fallbackAccent,
      layout: fallbackLayout,
      enabledSections: { ...defaultSections },
    }
  }

  const params = new URLSearchParams(window.location.search)
  const theme = (params.get('theme') as ThemePreset) || undefined
  const accent = (params.get('accent') as AccentPreset) || undefined
  const layout = (params.get('layout') as LayoutPreset) || undefined

  let stored: Partial<MenuState> = {}
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) stored = JSON.parse(raw) as Partial<MenuState>
  } catch {
    // ignore
  }

  return {
    theme: theme ?? stored.theme ?? fallbackTheme,
    accent: accent ?? stored.accent ?? fallbackAccent,
    layout: layout ?? stored.layout ?? fallbackLayout,
    enabledSections: { ...defaultSections, ...stored.enabledSections },
  }
}

export function persistMenuState(state: MenuState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // ignore
  }
}

export function applyThemeToDom(theme: ThemePreset, accent: AccentPreset, layout: LayoutPreset): void {
  const root = document.documentElement

  root.classList.remove('theme-dark', 'theme-light')
  if (theme === 'system') {
    const dark = window.matchMedia('(prefers-color-scheme: dark)').matches
    root.classList.add(dark ? 'theme-dark' : 'theme-light')
  } else {
    root.classList.add(theme === 'dark' ? 'theme-dark' : 'theme-light')
  }

  root.classList.remove(
    'accent-indigo',
    'accent-ocean',
    'accent-emerald',
    'accent-amber',
    'accent-rose',
    'accent-violet'
  )
  root.classList.add(`accent-${accent}`)

  root.classList.remove('preset-developer', 'preset-saas', 'preset-minimal')
  root.classList.add(`preset-${layout}`)
}
