import { EMAIL, MAILTO, SOCIAL } from '../data'
import CopyEmail from './CopyEmail'

export default function Contact() {
  return (
    <footer className="on-dark bg-deep px-5 pb-10 text-white sm:px-8 md:px-12">
      <section id="contact" aria-labelledby="contact-title" className="scroll-mt-4 pt-24 md:pt-36">
        <h2 id="contact-title" className="max-w-[14ch] font-serif text-5xl leading-[1.04] md:text-[6.5rem]">
          Tell me what you're building.
        </h2>
        <p className="mt-8 max-w-[32rem] text-lg leading-relaxed text-white/75">
          A web app, an integration, or a job your team does by hand every week. Email me and we'll work out what it needs.
        </p>
        <div className="mt-10 flex flex-wrap items-baseline gap-x-6 gap-y-3">
          <a href={MAILTO} className="break-all font-serif text-2xl underline decoration-white/30 underline-offset-[6px] hover:decoration-white md:text-4xl">
            {EMAIL}
          </a>
          <CopyEmail className="text-[15px] text-white/75 underline decoration-white/30 underline-offset-4 hover:text-white" />
        </div>
      </section>

      <div className="mt-24 flex flex-col gap-4 border-t border-white/15 pt-6 text-[15px] text-white/60 sm:flex-row sm:items-center sm:justify-between md:mt-36">
        <p>© {new Date().getFullYear()} Salahadin Hassen</p>
        <ul className="flex gap-6">
          {SOCIAL.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noreferrer" className="-my-2 inline-block py-2 hover:text-white">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
