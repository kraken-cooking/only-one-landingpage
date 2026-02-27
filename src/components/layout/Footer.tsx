import { useConfig } from '@/context/ConfigContext'
import styles from './Footer.module.scss'

export function Footer() {
  const { effectiveConfig } = useConfig()
  const { nav } = effectiveConfig

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.logo}>{nav.logoText}</span>
        <nav className={styles.links}>
          {nav.links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <span className={styles.copy}>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  )
}
