const PRINCIPLES = [
  'Understand the problem before writing code.',
  'Build for real use cases.',
  'Keep interfaces intuitive.',
  'Prioritize maintainability and reliability.',
  'Test the important workflows.',
  'Improve after the first implementation.',
]

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-4 px-5 py-24 sm:px-8 md:px-12 md:py-36">
      <div className="grid gap-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-6">
          <h2 id="about-title" className="font-serif text-4xl md:text-6xl">A little about me.</h2>
          <p className="mt-8 max-w-[36rem] font-serif text-2xl leading-[1.35] md:text-[1.9rem]">
            I'm a developer focused on building useful web applications, data-driven tools, integrations, and automation.
          </p>
          <p className="mt-6 max-w-[34rem] text-[17px] leading-[1.65]">
            I enjoy working across the stack, from shaping the interface and user experience to building the backend systems
            that make an application work.
          </p>
          <p className="mt-4 max-w-[34rem] text-[17px] leading-[1.65]">
            My approach is practical: understand the problem, build a working solution, test it properly, and improve it.
          </p>
          <p className="mt-8 text-[17px] font-medium">Available for remote freelance projects and collaborations.</p>
        </div>

        <div className="md:col-span-5 md:col-start-8 md:pt-4">
          <h3 className="font-serif text-2xl">How I work</h3>
          <ul className="mt-6 border-t border-ink/15">
            {PRINCIPLES.map((s) => (
              <li key={s} className="border-b border-ink/15 py-4 text-[17px] leading-[1.5]">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
