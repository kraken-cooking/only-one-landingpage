import { useConfig } from '@/context/ConfigContext'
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
        <h2 className={styles.title}>{features.title}</h2>
        <div className={styles.grid}>
          {features.items.map((item, i) => (
            <div key={i} className={styles.card}>
              <span className={styles.icon}>{item.icon}</span>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.description}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
