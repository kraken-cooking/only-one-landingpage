import { useState, useCallback } from 'react'
import { useConfig } from '@/context/ConfigContext'
import { Copy, Check } from 'lucide-react'
import styles from './QuickStart.module.scss'

export function QuickStart() {
  const { effectiveConfig } = useConfig()
  const quickStart = effectiveConfig.quickStart
  const [activeTab, setActiveTab] = useState(0)
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback(() => {
    if (!quickStart?.tabs?.[activeTab]) return
    navigator.clipboard.writeText(quickStart.tabs[activeTab].code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [quickStart, activeTab])

  if (!quickStart?.tabs?.length) return null

  return (
    <section className={`section ${styles.quickStart}`} id="quick-start">
      <div className="container">
        <h2 className={`section-title ${styles.title}`}>{quickStart.title}</h2>
        <div className={styles.tabs}>
          {quickStart.tabs.map((tab, i) => (
            <button
              key={i}
              type="button"
              className={styles.tab}
              data-active={activeTab === i}
              onClick={() => setActiveTab(i)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className={`quickstart-code ${styles.codeBlock}`}>
          <pre className={styles.code}>
            <code>{quickStart.tabs[activeTab].code}</code>
          </pre>
          <button
            type="button"
            className={styles.copyBtn}
            onClick={handleCopy}
            title="Copy"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
        </div>
      </div>
    </section>
  )
}
