import { useState } from 'react'
import { Info, X } from 'lucide-react'

export function DemoBanner() {
  const [dismissed, setDismissed] = useState(false)
  if (dismissed) return null

  return (
    <div className="flex items-center justify-center gap-2 bg-[var(--color-sidebar)] px-4 py-2.5 text-center text-xs text-white/90">
      <Info className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
      <span>
        <strong>Concept Project</strong> by{' '}
        <a href="https://abhishek-sain.github.io/bigcreater65/" className="underline hover:text-white" target="_blank" rel="noopener noreferrer">
          BIGCREATER65
        </a>{' '}
        &mdash; a fully interactive CRM demo. All data is fictional and stored only in your browser.
      </span>
      <button type="button" onClick={() => setDismissed(true)} aria-label="Dismiss notice" className="flex-shrink-0 text-white/60 hover:text-white">
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  )
}
