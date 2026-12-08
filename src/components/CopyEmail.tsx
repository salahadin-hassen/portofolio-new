import { useState } from 'react'
import { aria } from '../character/bus'
import { EMAIL } from '../data'

/** Copies the address; he nods when you do. */
export default function CopyEmail({ className = '' }: { className?: string }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard?.writeText(EMAIL).then(
      () => {
        setCopied(true)
        aria.nodAt = performance.now()
        setTimeout(() => setCopied(false), 1800)
      },
      () => {},
    )
  }
  return (
    <button type="button" onClick={copy} className={className} aria-live="polite">
      {copied ? 'Copied' : 'Copy email'}
    </button>
  )
}
