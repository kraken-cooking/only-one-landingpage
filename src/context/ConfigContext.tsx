import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { LandingConfig } from '@/config/types'
import {
  applyThemeToDom,
  getInitialMenuState,
  persistMenuState,
  type MenuState,
} from '@/lib/theme'

type ThemePreset = LandingConfig['theme']['preset']
type AccentPreset = LandingConfig['theme']['accent']
type LayoutPreset = LandingConfig['layout']['preset']

interface ConfigContextValue {
  config: LandingConfig
  menu: MenuState
  setTheme: (theme: ThemePreset) => void
  setAccent: (accent: AccentPreset) => void
  setLayout: (layout: LayoutPreset) => void
  setSectionEnabled: (id: string, enabled: boolean) => void
  copyConfig: () => void
  resetMenu: () => void
  effectiveConfig: LandingConfig
}

const ConfigContext = createContext<ConfigContextValue | null>(null)

interface ConfigProviderProps {
  children: ReactNode
  initialConfig: LandingConfig
}

export function ConfigProvider({ children, initialConfig }: ConfigProviderProps) {
  const [config] = useState<LandingConfig>(() => initialConfig)
  const [menu, setMenu] = useState<MenuState>(() =>
    getInitialMenuState(
      { ...initialConfig.layout.enabledSections },
      {
        theme: initialConfig.theme.preset,
        accent: initialConfig.theme.accent,
        layout: initialConfig.layout.preset,
      }
    )
  )

  useEffect(() => {
    applyThemeToDom(menu.theme, menu.accent, menu.layout)
  }, [menu.theme, menu.accent, menu.layout])

  useEffect(() => {
    persistMenuState(menu)
  }, [menu])

  const setTheme = useCallback((theme: ThemePreset) => {
    setMenu((prev) => ({ ...prev, theme }))
  }, [])

  const setAccent = useCallback((accent: AccentPreset) => {
    setMenu((prev) => ({ ...prev, accent }))
  }, [])

  const setLayout = useCallback((layout: LayoutPreset) => {
    setMenu((prev) => ({ ...prev, layout }))
  }, [])

  const setSectionEnabled = useCallback((id: string, enabled: boolean) => {
    setMenu((prev) => ({
      ...prev,
      enabledSections: { ...prev.enabledSections, [id]: enabled },
    }))
  }, [])

  const effectiveConfig = useMemo((): LandingConfig => {
    return {
      ...config,
      theme: { preset: menu.theme, accent: menu.accent },
      layout: {
        preset: menu.layout,
        enabledSections: menu.enabledSections,
      },
    }
  }, [config, menu])

  const copyConfig = useCallback(() => {
    const out = {
      ...effectiveConfig,
      layout: {
        ...effectiveConfig.layout,
        enabledSections: menu.enabledSections,
      },
    }
    navigator.clipboard.writeText(JSON.stringify(out, null, 2))
  }, [effectiveConfig, menu.enabledSections])

  const resetMenu = useCallback(() => {
    setMenu(
      getInitialMenuState(
        { ...config.layout.enabledSections },
        {
          theme: config.theme.preset,
          accent: config.theme.accent,
          layout: config.layout.preset,
        }
      )
    )
  }, [config])

  const value = useMemo(
    () => ({
      config,
      menu,
      setTheme,
      setAccent,
      setLayout,
      setSectionEnabled,
      copyConfig,
      resetMenu,
      effectiveConfig,
    }),
    [
      config,
      menu,
      setTheme,
      setAccent,
      setLayout,
      setSectionEnabled,
      copyConfig,
      resetMenu,
      effectiveConfig,
    ]
  )

  return <ConfigContext.Provider value={value}>{children}</ConfigContext.Provider>
}

export function useConfig() {
  const ctx = useContext(ConfigContext)
  if (!ctx) throw new Error('useConfig must be used within ConfigProvider')
  return ctx
}
