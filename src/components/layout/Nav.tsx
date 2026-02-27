import { useConfig } from '@/context/ConfigContext'
import { getNavIcon } from '@/lib/icons'
import styles from './Nav.module.scss'

export function Nav() {
  const { effectiveConfig } = useConfig()
  const { nav } = effectiveConfig
  const LogoIcon = nav.logoIcon ? getNavIcon(nav.logoIcon) : null

  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <a href="#" className={styles.logo}>
          {LogoIcon && <LogoIcon className={styles.logoIcon} size={28} />}
          {nav.logoText}
        </a>
        <nav className={styles.links}>
          {nav.links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a href={nav.cta.href} className={styles.cta}>
          {nav.cta.label}
        </a>
      </div>
    </header>
  )
}
