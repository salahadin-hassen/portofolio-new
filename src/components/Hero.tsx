import { Component, lazy, Suspense, type FocusEvent, type MouseEvent, type ReactNode } from 'react'
import { aria } from '../character/bus'
import { MAILTO } from '../data'
import CopyEmail from './CopyEmail'

// Three.js is most of the page's JavaScript: load it on its own so the words and links come first.
const FeltCharacter = lazy(() => import('./FeltCharacter'))

/** If the 3D chunk fails to load, keep the page and drop the character: the backdrop colour stays. */
class Optional extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    window.dispatchEvent(new Event('character:ready'))
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

const NAV = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

// he glances at whatever you're about to press
const lookAt = (e: MouseEvent<HTMLElement> | FocusEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect()
  aria.focus = { x: r.left + r.width / 2, y: r.top + r.height / 2 }
  aria.joy = 1
}
const lookAway = () => {
  aria.focus = null
  aria.joy = 0
}
const glance = { onMouseEnter: lookAt, onMouseLeave: lookAway, onFocus: lookAt, onBlur: lookAway }

export default function Hero() {
  return (
    <header className="on-dark relative h-[100svh] min-h-[600px] overflow-hidden bg-deep text-white">
      <Optional>
        <Suspense fallback={null}>
          <FeltCharacter />
        </Suspense>
      </Optional>
      {/* phones: the words sit over his hoodie, so darken it a little behind them */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-deep via-deep/70 to-transparent md:hidden" />

      <nav className="relative z-10 flex items-center justify-between gap-4 px-5 py-5 sm:px-8 md:px-12" aria-label="Main">
        <a href="#top" className="whitespace-nowrap font-serif text-[17px] sm:text-lg">Salahadin Hassen</a>
        <ul className="flex gap-4 text-[15px] text-white/85 sm:gap-7">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="-my-2 inline-block py-2 underline decoration-transparent underline-offset-[6px] transition-colors hover:text-white hover:decoration-white/60 focus-visible:decoration-white/60">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="pointer-events-none relative z-10 flex h-[calc(100%-76px)] flex-col justify-end px-5 pb-10 sm:px-8 md:justify-center md:px-12 md:pb-24">
        <div className="pointer-events-auto max-w-[40rem]">
          <h1 className="text-balance font-serif text-[2.35rem] leading-[1.04] tracking-[-0.01em] sm:text-6xl md:text-[4.6rem]">
            I build the software your business runs on.
          </h1>
          <p className="mt-4 max-w-[31rem] text-[17px] leading-relaxed text-white/80 md:mt-5 md:text-lg">
            Web applications, API integrations, and workflow automation. From thoughtful interfaces to reliable systems, built
            to solve real problems.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-8">
            <a
              href={MAILTO}
              {...glance}
              className="rounded-full bg-white px-6 py-3 text-[15px] font-medium text-deep transition-colors hover:bg-[#dfe4ff]"
            >
              Tell me about your project
            </a>
            <a
              href="#work"
              {...glance}
              className="rounded-full px-6 py-3 text-[15px] font-medium text-white ring-1 ring-inset ring-white/40 transition-colors hover:bg-white/10 hover:ring-white/70"
            >
              Explore my work
            </a>
          </div>
          <p className="mt-6 text-sm text-white/65 md:mt-8">
            Available for remote freelance projects.{' '}
            <span {...glance}>
              <CopyEmail className="text-white/85 underline decoration-white/40 underline-offset-4 hover:text-white hover:decoration-white" />
            </span>
          </p>
        </div>
      </div>
    </header>
  )
}
