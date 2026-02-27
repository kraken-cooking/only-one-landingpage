import { useConfig } from '@/context/ConfigContext'
import styles from './Nav.module.scss'

export function Nav() {
  const { effectiveConfig } = useConfig()
  const { nav } = effectiveConfig

  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <a href="#" className={styles.logo}>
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
