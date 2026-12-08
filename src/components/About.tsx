const SERVICES = [
  { what: 'Web apps', detail: 'SaaS MVPs, dashboards and internal tools, or new features for the app you already have.' },
  { what: 'API integrations', detail: 'REST APIs, webhooks and data kept in sync between the tools your team uses.' },
  { what: 'AI automation', detail: 'LLMs that read, sort and route the work, with a person checking where it matters.' },
]

const STEPS = [
  'Understand the problem and the result you want.',
  'Pick the simplest solution that will hold up.',
  'Build it, connect it and test it.',
  'Hand it over documented, and keep improving it.',
]

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="px-5 py-24 sm:px-8 md:px-12 md:py-36">
      <div className="grid gap-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-6">
          <h2 id="about-title" className="font-serif text-4xl md:text-6xl">About</h2>
          <p className="mt-8 max-w-[36rem] font-serif text-2xl leading-[1.35] md:text-[1.9rem]">
            I'm Salahadin, an independent full-stack developer and aerospace engineering student. I build the app,
            connect it to the services it depends on, and automate the steps nobody should be doing by hand.
          </p>
          <p className="mt-6 max-w-[34rem] text-[17px] leading-[1.65] text-mist">
            Most of my work is React and TypeScript on the front, Python and FastAPI on the back, PostgreSQL underneath,
            and n8n or an LLM API where a workflow needs one.
          </p>
        </div>

        <div className="space-y-14 md:col-span-5 md:col-start-8 md:pt-4">
          <dl className="space-y-6">
            {SERVICES.map((s) => (
              <div key={s.what}>
                <dt className="font-serif text-xl">{s.what}</dt>
                <dd className="mt-1 text-[16px] leading-[1.6] text-mist">{s.detail}</dd>
              </div>
            ))}
          </dl>
          <div>
            <h3 className="font-serif text-xl">How a project goes</h3>
            <ol className="mt-4 space-y-3">
              {STEPS.map((s, i) => (
                <li key={s} className="flex gap-4 text-[16px] leading-[1.6]">
                  <span className="w-5 shrink-0 font-serif text-cobalt">{i + 1}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
