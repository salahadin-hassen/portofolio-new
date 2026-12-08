const AREAS = [
  {
    title: 'Full-stack web applications',
    detail: 'Custom web applications, dashboards, admin panels, internal tools, and SaaS interfaces built around real business requirements.',
    examples: ['Business dashboards', 'Admin panels', 'Customer portals', 'Internal management systems', 'SaaS MVPs'],
  },
  {
    title: 'API integrations',
    detail: 'Connect applications and services so information moves reliably between the tools your business depends on.',
    examples: ['REST API integrations', 'Webhook workflows', 'Third-party services', 'Data synchronization', 'Backend integrations'],
  },
  {
    title: 'Workflow & data automation',
    detail: 'Reduce repetitive manual work with automation, structured data processing, and reliable workflows.',
    examples: ['Python automation', 'Lead processing', 'Data extraction', 'Data transformation', 'Business process automation'],
  },
  {
    title: 'Frontend & UI implementation',
    detail: 'Build responsive, polished interfaces with attention to visual hierarchy, interaction, usability, and maintainability.',
    examples: ['Responsive frontends', 'Dashboard interfaces', 'Component systems', 'UI from your designs', 'Usability improvements'],
  },
]

export default function Capabilities() {
  return (
    <section id="services" aria-labelledby="services-title" className="on-dark bg-ink px-5 py-24 text-white sm:px-8 md:px-12 md:py-36">
      <h2 id="services-title" className="max-w-[16ch] font-serif text-4xl leading-[1.08] md:text-6xl">What I can help you build.</h2>
      <p className="mt-6 max-w-[36rem] text-[17px] leading-relaxed text-white/70">
        From the first interface to the systems working behind it, I help turn practical requirements into working software.
      </p>

      <div className="mt-16 grid gap-x-16 gap-y-14 md:mt-20 md:grid-cols-2">
        {AREAS.map((a) => (
          <div key={a.title} className="border-t border-white/15 pt-7">
            <h3 className="font-serif text-2xl md:text-[1.75rem]">{a.title}</h3>
            <p className="mt-3 max-w-[32rem] text-[17px] leading-[1.6] text-white/85">{a.detail}</p>
            <p className="mt-4 max-w-[32rem] text-[15px] leading-[1.6] text-white/60">{a.examples.join(', ')}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
