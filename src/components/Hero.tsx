import type { FocusEvent, MouseEvent } from 'react'
import { aria } from '../character/bus'
import { EMAIL } from '../data'
import FeltCharacter from './FeltCharacter'
import CopyEmail from './CopyEmail'

const NAV = [
  { label: 'Work', href: '#work' },
  { label: 'Lab', href: '#lab' },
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
    <header className="on-dark relative h-[100svh] min-h-[560px] overflow-hidden bg-deep text-white">
      <FeltCharacter />
      {/* phones: the words sit over his hoodie, so darken it a little behind them */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-deep/90 via-deep/50 to-transparent md:hidden" />

      <nav className="relative z-10 flex items-center justify-between px-5 py-5 sm:px-8 md:px-12" aria-label="Main">
        <a href="#top" className="font-serif text-lg">Salahadin Hassen</a>
        <ul className="flex gap-5 text-[15px] text-white/85 sm:gap-7">
          {NAV.map((n) => (
            <li key={n.href} className={n.label === 'Lab' || n.label === 'About' ? 'hidden sm:block' : ''}>
              <a href={n.href} className="hover:text-white">{n.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="pointer-events-none relative z-10 flex h-[calc(100%-76px)] flex-col justify-end px-5 pb-10 sm:px-8 md:justify-center md:px-12 md:pb-24">
        <div className="pointer-events-auto max-w-[40rem]">
          <h1 className="text-balance font-serif text-[2.35rem] leading-[1.04] tracking-[-0.01em] sm:text-6xl md:text-[4.6rem]">
            I build the software your business runs on.
          </h1>
          <p className="mt-4 max-w-[30rem] text-[17px] md:mt-5 md:text-lg leading-relaxed text-white/80">
            Web apps, API integrations and AI automation, tested properly and looked after once they're live.
          </p>
          <div className="mt-6 flex flex-wrap items-center md:mt-8 gap-x-6 gap-y-3">
            <a
              href={`mailto:${EMAIL}`}
              {...glance}
              className="rounded-full bg-white px-6 py-3 text-[15px] font-medium text-deep transition-colors hover:bg-[#dfe4ff]"
            >
              Email me about a project
            </a>
            <span {...glance}>
              <CopyEmail className="text-[15px] text-white/85 underline decoration-white/40 underline-offset-4 hover:text-white hover:decoration-white" />
            </span>
          </div>
          <p className="mt-6 text-sm text-white/60 md:mt-8">Taking on new projects. Click my face, I don't mind.</p>
        </div>
      </div>
    </header>
  )
}
