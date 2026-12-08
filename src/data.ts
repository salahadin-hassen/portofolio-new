export const EMAIL = 'salahadinhassen65@gmail.com'

export const SOCIAL = [
  { label: 'GitHub', href: 'https://github.com/salahadin-hassen' },
  { label: 'X', href: 'https://x.com/ItsSalahadin' },
  { label: 'Telegram', href: 'https://t.me/Voyager_557' },
]

export type Project = {
  name: string
  kind: string
  when: string
  status: string
  image: string
  /** where the screenshot was taken, shown as its credit line */
  source: string
  alt: string
  summary: string
  stack: string[]
  links: { label: string; href: string }[]
}

export const PROJECTS: Project[] = [
  {
    name: 'Opportunity Hub',
    kind: 'Web app',
    when: 'Since September 2026',
    status: 'Live',
    image: '/work/opportunity-hub.jpg',
    source: 'opportunities.sahelyon.com',
    alt: 'Opportunity Hub home page: a large headline, “There’s more out there for you”, over a photo of students on a campus path.',
    summary:
      'Collects scholarships, internships and research programmes from their official sources, checks each person’s eligibility against their profile, and walks them through saving and applying. I designed and built it on my own, with an automated test suite.',
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Alembic'],
    links: [
      { label: 'Visit the site', href: 'https://opportunities.sahelyon.com/' },
      { label: 'Read the code', href: 'https://github.com/salahadin-hassen/opportunity-hub' },
    ],
  },
  {
    name: 'Lead Intelligence',
    kind: 'AI automation',
    when: 'October 2026',
    status: 'Demo online, still in development',
    image: '/work/leadintel.jpg',
    source: 'leadintel.sahelyon.com',
    alt: 'LeadIntel page: “Inbound leads verified in real time, without pipeline friction”, above a four-step pipeline.',
    summary:
      'Website enquiries usually wait in an inbox until someone sorts them. Here n8n receives each one, a FastAPI service rejects duplicates at the database level and scores buying intent (rules by default, an LLM if you want it), and high-priority leads send a Telegram alert. 308 automated tests.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'n8n', 'Render'],
    links: [
      { label: 'Try the demo', href: 'https://leadintel.sahelyon.com/demo' },
      { label: 'Read the code', href: 'https://github.com/salahadin-hassen/lead-intelligence-automation' },
    ],
  },
]

export const IN_PROGRESS = [
  {
    name: 'Lead-to-Delivery',
    when: 'November 2026',
    summary:
      'When a deal is marked won in the CRM, it opens a client onboarding portal, creates the project and tasks from a template, and keeps ClickUp, Slack and Google Sheets in sync. Tested against simulated APIs so far.',
    href: 'https://github.com/salahadin-hassen/Lead-to-Delivery',
  },
  {
    name: 'SheetOps',
    when: 'October–November 2026',
    summary:
      'Checks a supplier’s weekly price list against the catalogue, applies the safe changes, holds risky ones for approval, and publishes the result to Google Sheets through n8n. Tested offline and in a simulator.',
    href: 'https://github.com/salahadin-hassen/SheetOps',
  },
  {
    name: 'EUEE Prep',
    when: 'July–October 2026',
    summary:
      'A study app for the Ethiopian University Entrance Exam: an offline-first Flutter app, a Next.js and Supabase studio for writing questions, and a Gemini worker that drafts questions from past papers for human review.',
    href: 'https://github.com/salahadin-hassen/euee-prep',
  },
]

export const LAB = [
  { name: 'Mainframe', what: 'A needle-felted 3D character that watches your cursor', path: 'mainframe' },
  { name: 'Splash Squad', what: 'A 3D physics party game for one to four players', path: 'splash-squad' },
  { name: 'Aurai', what: 'A wellness app landing page led by video', path: 'aurai' },
  { name: 'Cinematic', what: 'A streaming service hero in full-screen video', path: 'cinematic' },
  { name: 'Grass footer', what: 'A footer of grass you can brush with the cursor', path: 'grass-footer' },
  { name: 'Offline', what: 'A footer that opens onto a video scene', path: 'offline' },
  { name: 'Meadowbell', what: 'A site for an animated farming series', path: 'meadowbell' },
  { name: 'Sora-ya Tea', what: 'A bilingual tea shop', path: 'sora-ya' },
  { name: 'Planet Jumping', what: 'A planet explorer drawn on canvas', path: 'planet-jumping' },
]

export const LAB_URL = 'https://lab.sahelyon.com/'
