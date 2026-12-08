import { IN_PROGRESS, PROJECTS } from '../data'

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="py-24 md:py-36">
      <h2 id="work-title" className="px-5 font-serif text-4xl sm:px-8 md:px-12 md:text-6xl">Selected work</h2>

      <div className="mt-14 space-y-28 md:mt-20 md:space-y-40">
        {PROJECTS.map((p, i) => {
          const flip = i % 2 === 1
          return (
            <article key={p.name} className="grid items-center gap-10 md:grid-cols-12 md:gap-0">
              {/* the screenshot runs off one edge of the page, lying on it with a real shadow */}
              <figure className={`md:col-span-7 ${flip ? 'md:order-2 md:col-start-6 md:pl-6' : 'md:pr-6'}`}>
                <img
                  src={p.image}
                  alt={p.alt}
                  width={1280}
                  height={800}
                  loading="lazy"
                  className={`w-full shadow-[0_30px_60px_-20px_rgba(15,20,64,0.35),0_12px_24px_-12px_rgba(15,20,64,0.25)] ${flip ? 'md:rounded-l-lg' : 'md:rounded-r-lg'}`}
                />
                <figcaption className={`mt-3 px-5 text-sm text-mist sm:px-8 ${flip ? 'md:px-0' : 'md:pl-12'}`}>{p.source}</figcaption>
              </figure>

              <div className={`px-5 sm:px-8 md:col-span-5 ${flip ? 'md:order-1 md:pl-12 md:pr-8' : 'md:pl-14 md:pr-12'}`}>
                <p className="text-[15px] text-mist">{p.kind}. {p.when}. {p.status}.</p>
                <h3 className="mt-2 font-serif text-3xl md:text-[2.6rem] md:leading-[1.1]">{p.name}</h3>
                <p className="mt-5 max-w-[34rem] text-[17px] leading-[1.65]">{p.summary}</p>
                <p className="mt-5 text-[15px] text-mist">Built with {p.stack.join(', ')}</p>
                <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[16px] font-medium">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="text-cobalt underline decoration-cobalt/30 underline-offset-4 hover:decoration-cobalt">
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <div className="mx-5 mt-28 sm:mx-8 md:mx-12 md:mt-40">
        <h3 className="font-serif text-2xl md:text-3xl">On the bench</h3>
        <p className="mt-2 max-w-[34rem] text-[17px] text-mist">Working, but not finished or not yet deployed.</p>
        <ul className="mt-8 border-t border-ink/15">
          {IN_PROGRESS.map((p) => (
            <li key={p.name} className="grid gap-2 border-b border-ink/15 py-7 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-4">
                <a href={p.href} target="_blank" rel="noreferrer" className="font-serif text-xl hover:text-cobalt md:text-2xl">{p.name}</a>
                <p className="mt-1 text-[15px] text-mist">{p.when}</p>
              </div>
              <p className="max-w-[40rem] text-[16px] leading-[1.65] md:col-span-8">{p.summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
