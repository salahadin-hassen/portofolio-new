import { useRef, useState, type PointerEvent } from 'react'
import { LAB, LAB_URL } from '../data'

/** An index of design experiments; on hover a still of the piece follows the cursor. */
export default function Lab() {
  const [hover, setHover] = useState<string | null>(null)
  const preview = useRef<HTMLImageElement>(null)
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || !preview.current) return
    const r = e.currentTarget.getBoundingClientRect()
    preview.current.style.transform = `translate(${e.clientX - r.left + 28}px, ${e.clientY - r.top - 120}px)`
  }

  return (
    <section id="lab" aria-labelledby="lab-title" className="on-dark relative overflow-hidden bg-ink py-24 text-white md:py-36" onPointerMove={move}>
      <div className="px-5 sm:px-8 md:px-12">
        <h2 id="lab-title" className="font-serif text-4xl md:text-6xl">The lab</h2>
        <p className="mt-5 max-w-[34rem] text-[17px] leading-relaxed text-white/70">
          Interfaces I build to practise the craft: 3D, video, motion and touch. Every one is live, so open them and play.
        </p>

        <ul className="mt-14 border-t border-white/15" onMouseLeave={() => setHover(null)}>
          {LAB.map((l) => (
            <li key={l.path} className="border-b border-white/15">
              <a
                href={`${LAB_URL}${l.path}/`}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => setHover(l.path)}
                onFocus={() => setHover(null)}
                className="group flex flex-col gap-1 py-5 md:flex-row md:items-baseline md:justify-between md:gap-8"
              >
                <span className="font-serif text-2xl transition-colors group-hover:text-[#9fb0ff] md:text-4xl">{l.name}</span>
                <span className="text-[15px] text-white/60 md:text-right">{l.what}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-[15px] text-white/60">
          All of them at{' '}
          <a href={LAB_URL} target="_blank" rel="noreferrer" className="text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
            lab.sahelyon.com
          </a>
        </p>
      </div>

      <img
        ref={preview}
        src={hover ? `/lab/${hover}.jpg` : undefined}
        alt=""
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 z-20 hidden w-[360px] rounded-md shadow-2xl transition-opacity duration-150 md:block ${hover ? 'opacity-100' : 'opacity-0'}`}
      />
    </section>
  )
}
