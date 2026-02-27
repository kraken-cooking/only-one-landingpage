import { useConfig } from '@/context/ConfigContext'
import { getFeatureIcon } from '@/lib/icons'
import styles from './Features.module.scss'

export function Features() {
  const { effectiveConfig } = useConfig()
  const { features } = effectiveConfig

  return (
    <section className={`section ${styles.features}`} id="features">
      <div className="container">
        {features.sectionLabel && (
          <span className="section-label">{features.sectionLabel}</span>
        )}
        <h2 className={`section-title ${styles.title}`}>{features.title}</h2>
        <div className={`features-grid ${styles.grid}`}>
          {features.items.map((item, i) => {
            const IconComponent = getFeatureIcon(item.icon)
            return (
              <div key={i} className={styles.card}>
                <span className={styles.icon}>
                  {IconComponent ? (
                    <IconComponent size={32} aria-hidden />
                  ) : (
                    item.icon
                  )}
                </span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.description}>{item.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
