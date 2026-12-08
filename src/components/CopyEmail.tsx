import { useEffect, useRef, useState } from 'react'
import { aria } from '../character/bus'
import { EMAIL } from '../data'

type State = 'idle' | 'copied' | 'failed'

/** Older browsers and non-secure pages have no async clipboard; fall back to a selected textarea. */
function copyText(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text)
  return new Promise((resolve, reject) => {
    const t = document.createElement('textarea')
    t.value = text
    t.setAttribute('readonly', '')
    t.style.position = 'fixed'
    t.style.opacity = '0'
    document.body.appendChild(t)
    t.select()
    const ok = document.execCommand('copy')
    t.remove()
    if (ok) resolve()
    else reject(new Error('copy failed'))
  })
}

/** Copies the address and says so to screen readers; the character nods when it works. */
export default function CopyEmail({ className = '' }: { className?: string }) {
  const [state, setState] = useState<State>('idle')
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = () => {
    copyText(EMAIL).then(
      () => {
        setState('copied')
        aria.nodAt = performance.now()
      },
      () => setState('failed'),
    )
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), 2400)
  }

  const label = state === 'copied' ? 'Email copied' : state === 'failed' ? `Couldn't copy. It's ${EMAIL}` : 'Copy email'
  return (
    <>
      <button type="button" onClick={copy} className={className}>
        {label}
      </button>
      <span role="status" className="sr-only">
        {state === 'copied' ? `${EMAIL} copied to the clipboard` : state === 'failed' ? `Couldn't copy. The address is ${EMAIL}` : ''}
      </span>
    </>
  )
}
