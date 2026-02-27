import { useState } from 'react'
import { useConfig } from '@/context/ConfigContext'
import { Check } from 'lucide-react'
import styles from './Pricing.module.scss'

export function Pricing() {
  const { effectiveConfig } = useConfig()
  const pricing = effectiveConfig.pricing
  const [yearly, setYearly] = useState(true)

  if (!pricing?.plans?.length) return null

  return (
    <section className={`section ${styles.pricing}`} id="pricing">
      <div className="container">
        <h2 className={`section-title ${styles.title}`}>Pricing</h2>
        {pricing.monthlyYearlyToggle && (
          <div className={`pricing-toggle-wrap ${styles.toggleWrap}`}>
            <span className={yearly ? styles.muted : undefined}>Monthly</span>
            <button
              type="button"
              className={styles.toggle}
              onClick={() => setYearly((y) => !y)}
              role="switch"
              aria-checked={yearly}
            >
              <span className={styles.slider} data-active={yearly} />
            </button>
            <span className={!yearly ? styles.muted : undefined}>
              Yearly <span className={styles.badge}>2 months free</span>
            </span>
          </div>
        )}
        <div className={`pricing-grid ${styles.grid}`}>
          {pricing.plans.map((plan, i) => {
            const showYearly = pricing.monthlyYearlyToggle && yearly && plan.priceYearly != null
            const displayPrice = showYearly ? plan.priceYearly : plan.price
            const displayPeriod = showYearly ? (plan.periodYearly ?? '/year') : plan.period
            return (
            <div
              key={i}
              className={styles.card}
              data-highlighted={plan.highlighted ?? false}
            >
              <h3 className={styles.planName}>{plan.name}</h3>
              <div className={styles.price}>
                {displayPrice}
                <span className={styles.period}>{displayPeriod}</span>
              </div>
              <ul className={styles.features}>
                {plan.features.map((f, j) => (
                  <li key={j}>
                    <Check size={16} className={styles.check} />
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#" className={styles.cta}>
                {plan.cta}
              </a>
            </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
