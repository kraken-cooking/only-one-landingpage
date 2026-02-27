import { useConfig } from '@/context/ConfigContext'
import styles from './Hero.module.scss'

export function Hero() {
  const { effectiveConfig } = useConfig()
  const { hero } = effectiveConfig

  return (
    <section className={`hero-section ${styles.hero}`} id="hero">
      <div className={`container ${styles.inner}`}>
        <div className={`hero-content ${styles.content}`}>
          <h1 className={`${styles.headline} hero-headline`}>{hero.headline}</h1>
          <p className={`hero-subtitle ${styles.subtitle}`}>{hero.subtitle}</p>
          <div className={`hero-ctas ${styles.ctas}`}>
            <a href={hero.primaryCTA.href} className={styles.primaryCta}>
              {hero.primaryCTA.label}
            </a>
            {hero.secondaryCTA && (
              <a href={hero.secondaryCTA.href} className={styles.secondaryCta}>
                {hero.secondaryCTA.label}
              </a>
            )}
          </div>
          {hero.stats && hero.stats.length > 0 && (
            <div className={`hero-stats ${styles.stats}`}>
              {hero.stats.map((stat, i) => (
                <span key={i} className={styles.stat}>
                  <strong>{stat.value}</strong> {stat.label}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
