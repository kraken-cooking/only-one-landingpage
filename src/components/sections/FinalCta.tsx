import { useConfig } from '@/context/ConfigContext'
import styles from './FinalCta.module.scss'

export function FinalCta() {
  const { effectiveConfig } = useConfig()
  const { finalCta } = effectiveConfig

  return (
    <section className={`section ${styles.finalCta}`} id="cta">
      <div className={`container ${styles.inner}`}>
        <h2 className={styles.headline}>{finalCta.headline}</h2>
        <a href={finalCta.button.href} className={styles.button}>
          {finalCta.button.label}
        </a>
        {finalCta.socialProof && (
          <p className={styles.socialProof}>{finalCta.socialProof}</p>
        )}
      </div>
    </section>
  )
}
