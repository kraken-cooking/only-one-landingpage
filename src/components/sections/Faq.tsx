import { useState } from 'react'
import { useConfig } from '@/context/ConfigContext'
import { ChevronDown } from 'lucide-react'
import styles from './Faq.module.scss'

export function Faq() {
  const { effectiveConfig } = useConfig()
  const faq = effectiveConfig.faq
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  if (!faq?.items?.length) return null

  return (
    <section className={`section ${styles.faq}`} id="faq">
      <div className="container">
        <h2 className={`section-title ${styles.title}`}>{faq.title}</h2>
        <div className={`faq-list ${styles.list}`}>
          {faq.items.map((item, i) => (
            <div
              key={i}
              className={styles.item}
              data-open={openIndex === i}
            >
              <button
                type="button"
                className={styles.question}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
              >
                {item.question}
                <ChevronDown className={styles.chevron} size={20} />
              </button>
              {openIndex === i && (
                <div className={styles.answer}>{item.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
