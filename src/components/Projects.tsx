import { useEffect, useState } from 'react'
import { GROUPS, OPEN_SOURCE, PROJECTS, type Link, type Project } from '../data'

type Filter = (typeof GROUPS)[number]['id']

const linkClass = 'text-cobalt underline decoration-cobalt/30 underline-offset-4 hover:decoration-cobalt'

function Links({ links, name }: { links: Link[]; name: string }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2">
      {links.map((l) => (
        <li key={l.href}>
          <a href={l.href} target="_blank" rel="noreferrer" className={linkClass}>
            {l.label}
            <span className="sr-only">: {name} (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * The featured screenshot. Projects with a landing page can play a tour of it: hovering the image,
 * or pressing the button under it, fades in a full-length capture that glides from top to bottom.
 * With reduced motion the capture doesn't move; the frame becomes scrollable instead.
 */
function Shot({ p, flip }: { p: Project; flip: boolean }) {
  const page = p.landing
  const [on, setOn] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [wanted, setWanted] = useState(false)
  const [still, setStill] = useState(reducedMotion)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setStill(mq.matches)
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const play = (v: boolean) => {
    if (v) setWanted(true)
    setOn(v)
  }
  const hover = (v: boolean) => (e: React.PointerEvent) => {
    if (page && e.pointerType === 'mouse' && !still) play(v)
  }

  const showing = on && loaded
  // the capture is 1200px wide and the frame is 16:10, so the frame shows 750px of it
  const travel = page ? (1 - 750 / page.height) * 100 : 0
  const ms = page ? Math.round((page.height - 750) * 2.1) : 0

  return (
    <figure className={`lg:col-span-7 ${flip ? 'lg:order-2 lg:col-start-6 lg:pl-6' : 'lg:pr-6'}`}>
      <div
        onPointerEnter={hover(true)}
        onPointerLeave={hover(false)}
        className={`relative aspect-[16/10] overflow-hidden shadow-[0_30px_60px_-20px_rgba(15,20,64,0.35),0_12px_24px_-12px_rgba(15,20,64,0.25)] ${flip ? 'lg:rounded-l-lg' : 'lg:rounded-r-lg'} ${showing && still ? 'overflow-y-auto overscroll-contain' : ''}`}
        tabIndex={showing && still ? 0 : undefined}
        aria-label={showing && still ? `${p.name} landing page, scrollable` : undefined}
      >
        <img
          src={`/projects/${p.image}-1440.webp`}
          srcSet={`/projects/${p.image}-960.webp 960w, /projects/${p.image}-1440.webp 1440w`}
          sizes="(min-width: 1024px) 58vw, 100vw"
          alt={showing ? '' : p.alt}
          width={1440}
          height={900}
          loading="lazy"
          decoding="async"
          className={`w-full ${showing && still ? 'hidden' : ''}`}
        />
        {page && wanted && (
          <img
            src={`/projects/${p.image}-page.webp`}
            alt={showing ? page.alt : ''}
            width={1200}
            height={page.height}
            decoding="async"
            onLoad={() => setLoaded(true)}
            className={`left-0 top-0 w-full transition-opacity duration-300 ${still ? (showing ? 'relative' : 'absolute opacity-0') : 'absolute'} ${!still && !showing ? 'opacity-0' : ''}`}
            style={
              still
                ? undefined
                : {
                    transform: `translateY(${showing ? -travel : 0}%)`,
                    transition: `opacity 300ms, transform ${showing ? ms : 900}ms cubic-bezier(.45,0,.35,1)`,
                  }
            }
          />
        )}
      </div>
      <figcaption className={`mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-5 text-sm text-mist sm:px-8 ${flip ? 'lg:pl-0 lg:pr-8' : 'lg:pl-12 lg:pr-0'}`}>
        <span>{showing && page ? `${page.url}, landing page` : p.source}</span>
        {page && (
          <button
            type="button"
            onClick={() => play(!on)}
            className="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
          >
            {!on ? (still ? 'Show the whole landing page' : 'Scroll through the landing page') : loaded ? 'Back to the screenshot' : 'Loading the landing page…'}
          </button>
        )}
      </figcaption>
    </figure>
  )
}

/** The substantial applications: a large screenshot running off one edge, the story beside it. */
function Feature({ p, flip }: { p: Project; flip: boolean }) {
  return (
    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-0">
      <Shot p={p} flip={flip} />

      <div className={`px-5 sm:px-8 lg:col-span-5 ${flip ? 'lg:order-1 lg:pl-12 lg:pr-8' : 'lg:pl-14 lg:pr-12'}`}>
        <p className="text-[15px] text-mist">{p.category}</p>
        <h3 className="mt-2 font-serif text-3xl lg:text-[2.6rem] lg:leading-[1.1]">{p.name}</h3>
        <p className="mt-3 text-[15px] font-medium text-ink/80">{p.status}</p>
        <p className="mt-5 max-w-[34rem] text-[17px] leading-[1.65]">{p.summary}</p>
        {p.built && (
          <>
            <h4 className="mt-6 text-[15px] font-semibold">What I built</h4>
            <ul className="mt-2 max-w-[34rem] space-y-1.5 text-[16px] leading-[1.55] text-ink/85">
              {p.built.map((b) => (
                <li key={b} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-cobalt/60" />
                  {b}
                </li>
              ))}
            </ul>
          </>
        )}
        <p className="mt-5 text-[15px] text-mist">Built with {p.stack.join(', ')}</p>
        <div className="mt-6 text-[16px] font-medium">
          <Links links={p.links} name={p.name} />
        </div>
      </div>
    </article>
  )
}

/** Everything else with a screenshot: lighter, browsable, same collection. */
/**
 * A smaller project: the screenshot and the title both open the project (its live page, or its source
 * when there is no live version). Hovering or focusing it lifts the card and eases the screenshot in a little.
 */
function Tile({ p }: { p: Project }) {
  const main = p.links[0]
  return (
    <li className="group flex flex-col">
      <a
        href={main.href}
        target="_blank"
        rel="noreferrer"
        tabIndex={-1}
        className="block overflow-hidden rounded-md shadow-[0_18px_40px_-22px_rgba(15,20,64,0.45)] transition-[transform,box-shadow] duration-500 ease-out group-hover:shadow-[0_30px_60px_-24px_rgba(15,20,64,0.55)] group-focus-within:shadow-[0_30px_60px_-24px_rgba(15,20,64,0.55)] motion-safe:group-hover:-translate-y-1 motion-safe:group-focus-within:-translate-y-1"
      >
        {p.image ? (
          <img
            src={`/projects/${p.image}-960.webp`}
            alt={p.alt}
            width={960}
            height={600}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.045] motion-safe:group-focus-within:scale-[1.045]"
          />
        ) : (
          <div className="flex aspect-[16/10] w-full flex-col justify-center bg-ink px-7 py-6 text-white transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.02] motion-safe:group-focus-within:scale-[1.02] sm:px-9">
            <p className="text-[13px] text-white/60">How it works</p>
            <ol className="mt-3 space-y-2">
              {p.flow?.map((step, i) => (
                <li key={step} className="flex items-baseline gap-3 text-[15px] leading-snug">
                  <span className="w-4 shrink-0 font-serif text-white/50">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        )}
      </a>
      <p className="mt-5 text-[14px] text-mist">{p.category}</p>
      <h3 className="mt-1 font-serif text-2xl">
        <a
          href={main.href}
          target="_blank"
          rel="noreferrer"
          className="decoration-ink/30 underline-offset-[6px] hover:underline group-hover:underline"
        >
          {p.name}
          <span className="sr-only"> ({main.label.toLowerCase()}, opens in a new tab)</span>
        </a>
      </h3>
      <p className="mt-2 text-[16px] leading-[1.6]">{p.summary}</p>
      {p.status !== 'Live' && <p className="mt-2 text-[14px] font-medium text-ink/80">{p.status}</p>}
      <p className="mt-2 text-[14px] text-mist">{p.stack.join(', ')}</p>
      <div className="mt-3 text-[15px] font-medium">
        <Links links={p.links} name={p.name} />
      </div>
    </li>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('all')
  const shown = PROJECTS.filter((p) => filter === 'all' || p.group === filter)
  const featured = shown.filter((p) => p.featured)
  const tiles = shown.filter((p) => !p.featured && (p.image || p.flow))
  const benched = shown.filter((p) => !p.featured && !p.image && !p.flow)
  const groupLabel = GROUPS.find((g) => g.id === filter)!.label

  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-4 py-24 md:py-36">
      <div className="px-5 sm:px-8 md:px-12">
        <h2 id="work-title" className="font-serif text-4xl md:text-6xl">Things I've built.</h2>
        <p className="mt-5 max-w-[34rem] text-[17px] leading-relaxed text-mist">
          A collection of applications, tools, and interactive experiences I've designed and developed.
        </p>

        <div role="group" aria-label="Filter projects by type" className="mt-10 flex flex-wrap gap-2">
          {GROUPS.map((g) => {
            const on = filter === g.id
            return (
              <button
                key={g.id}
                type="button"
                    onClick={() => setFilter(g.id)}
                className={`rounded-full px-4 py-2 text-[15px] transition-colors ${
                  on ? 'bg-ink text-white' : 'text-ink ring-1 ring-inset ring-ink/20 hover:ring-ink/50'
                }`}
              >
                {g.label}
              </button>
            )
          })}
        </div>
        <p role="status" className="mt-4 text-[14px] text-mist">
          {filter === 'all' ? `All ${shown.length} projects` : `${shown.length} ${shown.length === 1 ? 'project' : 'projects'} in ${groupLabel}`}
        </p>
      </div>

      {featured.length > 0 && (
        <div className="mt-14 space-y-24 md:mt-20 md:space-y-36">
          {featured.map((p, i) => (
            <Feature key={p.name} p={p} flip={i % 2 === 1} />
          ))}
        </div>
      )}

      {tiles.length > 0 && (
        <div className={`px-5 sm:px-8 md:px-12 ${featured.length ? 'mt-28 md:mt-40' : 'mt-14 md:mt-20'}`}>
          {featured.length > 0 && <h3 className="font-serif text-2xl md:text-3xl">More projects</h3>}
          <ul className={`grid gap-x-8 gap-y-14 md:grid-cols-2 xl:grid-cols-3 ${featured.length ? 'mt-10' : ''}`}>
            {tiles.map((p) => (
              <Tile key={p.name} p={p} />
            ))}
          </ul>
        </div>
      )}

      <div className="mx-5 mt-24 sm:mx-8 md:mx-12 md:mt-32">
        <h3 className="font-serif text-2xl md:text-3xl">Open source</h3>
        <p className="mt-2 max-w-[40rem] text-[17px] leading-[1.6] text-mist">
          Merged contributions to{' '}
          <a href="https://github.com/python/typeshed" target="_blank" rel="noreferrer" className={linkClass}>
            python/typeshed
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          , the type stubs that mypy, Pyright and other Python type checkers rely on.
        </p>
        <ul className="mt-8 border-t border-ink/15">
          {OPEN_SOURCE.map((c) => (
            <li key={c.number} className="grid gap-2 border-b border-ink/15 py-7 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-4">
                <h4 className="font-serif text-xl md:text-2xl">{c.title}</h4>
                <p className="mt-1 text-[15px] text-mist">
                  Pull request #{c.number}, merged {c.merged}
                </p>
              </div>
              <div className="md:col-span-8">
                <p className="max-w-[40rem] text-[16px] leading-[1.65]">{c.summary}</p>
                <div className="mt-3 text-[15px] font-medium">
                  <a href={c.href} target="_blank" rel="noreferrer" className={linkClass}>
                    View pull request
                    <span className="sr-only">: {c.title} (opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {benched.length > 0 && (
        <div className="mx-5 mt-24 sm:mx-8 md:mx-12 md:mt-32">
          <h3 className="font-serif text-2xl md:text-3xl">Still in development</h3>
          <p className="mt-2 max-w-[34rem] text-[17px] text-mist">Working, but not finished or not yet deployed. No screenshots yet.</p>
          <ul className="mt-8 border-t border-ink/15">
            {benched.map((p) => (
              <li key={p.name} className="grid gap-2 border-b border-ink/15 py-7 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-4">
                  <h4 className="font-serif text-xl md:text-2xl">{p.name}</h4>
                  <p className="mt-1 text-[15px] text-mist">{p.category}</p>
                </div>
                <div className="md:col-span-8">
                  <p className="max-w-[40rem] text-[16px] leading-[1.65]">{p.summary}</p>
                  <p className="mt-3 text-[14px] font-medium text-ink/80">{p.status}</p>
                  <p className="mt-1 text-[14px] text-mist">{p.stack.join(', ')}</p>
                  <div className="mt-3 text-[15px] font-medium">
                    <Links links={p.links} name={p.name} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
