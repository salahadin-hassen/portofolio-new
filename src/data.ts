export const EMAIL = 'contact@sahelyon.com'
export const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent('Project inquiry')}`

export const SOCIAL = [
  { label: 'GitHub', href: 'https://github.com/salahadin-hassen' },
  { label: 'X', href: 'https://x.com/ItsSalahadin' },
  { label: 'Telegram', href: 'https://t.me/Voyager_557' },
]

/** Filter groups. Categories describe a project; groups only drive the filter. */
export const GROUPS = [
  { id: 'all', label: 'All' },
  { id: 'full-stack', label: 'Full-stack' },
  { id: 'automation', label: 'Automation & data' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'interactive', label: 'Interactive & 3D' },
] as const

export type GroupId = Exclude<(typeof GROUPS)[number]['id'], 'all'>

export type Link = { label: string; href: string }

export type Project = {
  name: string
  category: string
  group: GroupId
  /** honest, current state of the project */
  status: string
  summary: string
  /** what I implemented, shown on featured projects */
  built?: string[]
  stack: string[]
  /** base name of the screenshots in /public/projects (name-960.webp, name-1440.webp) */
  image?: string
  /** where the screenshot was taken, shown as its credit line on featured projects */
  source?: string
  alt?: string
  /** a full-length capture of the landing page (name-page.webp, 1200px wide) that the featured image can scroll through */
  landing?: { url: string; height: number; alt: string }
  /** for projects with nothing to screenshot (a bot without a public link): the steps a user goes through */
  flow?: string[]
  links: Link[]
  featured?: boolean
}

const LAB = 'https://lab.sahelyon.com'
const REPO = 'https://github.com/salahadin-hassen/design-inpo'
const lab = (path: string, folder: string | null = path): Link[] => [
  { label: 'Open it', href: `${LAB}/${path}/` },
  { label: 'Source', href: folder ? `${REPO}/tree/main/${folder}` : REPO },
]

export const PROJECTS: Project[] = [
  // Featured: the substantial applications
  {
    name: 'Opportunity Hub',
    category: 'Full-stack application',
    group: 'full-stack',
    status: 'Live',
    featured: true,
    summary:
      'An opportunity discovery platform that collects scholarships, internships and research programmes from their official sources and helps people check whether they’re eligible. I designed and built it on my own.',
    built: [
      'Data ingestion from official programme pages',
      'Search and filtering across the whole index',
      'Eligibility checks against each person’s profile, with the evidence for every rule',
      'Saving and tracking applications',
      'An automated test suite',
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Alembic'],
    image: 'opportunity-hub',
    source: 'opportunities.sahelyon.com',
    landing: {
      url: 'opportunities.sahelyon.com',
      height: 3717,
      alt: 'The Opportunity Hub landing page: “Discover a world of opportunity” beside an antique globe, the globe opening into maps of the Americas and Europe with a listing pinned to it, and the Expedition Ledger listing deadlines by type.',
    },
    alt: 'The Opportunity Hub homepage: “Discover a world of opportunity” beside an illustrated antique globe, with a card for the ETH Student Summer Research Fellowship pinned to Zurich and region filters below.',
    links: [
      { label: 'Visit the site', href: 'https://opportunities.sahelyon.com/' },
      { label: 'View source', href: 'https://github.com/salahadin-hassen/opportunity-hub' },
    ],
  },
  {
    name: 'MESA',
    category: 'Full-stack application',
    group: 'full-stack',
    status: 'Live demo of a fictional restaurant. It takes no real payments; the card option is clearly simulated.',
    featured: true,
    summary:
      'A restaurant website with online ordering, a manager dashboard and a kitchen display, all running on one FastAPI and PostgreSQL backend.',
    built: [
      'Ordering with dish options, pickup or delivery, and guest checkout with a private tracking link',
      'Server-side pricing that rechecks every order and makes retries safe',
      'A kitchen ticket board whose changes reach the guest’s tracking page and the dashboard',
      'A manager dashboard with analytics computed from orders, plus menu and opening-hours editing',
      'Staff sign-in with roles, rate limiting and CSRF protection',
      '107 automated tests, including accessibility checks',
    ],
    stack: ['React', 'TypeScript', 'Tailwind', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Cloudflare Workers'],
    image: 'mesa',
    source: 'mesa.sahelyon.com',
    alt: 'The MESA homepage: a giant MESA wordmark on tomato red with cut-out dishes around it (pasta, pizza, coffee, tiramisu, lemonade) and a “Start an order” button.',
    landing: {
      url: 'mesa.sahelyon.com',
      height: 5250,
      alt: 'The MESA homepage from top to bottom: the hero with cut-out dishes, a pinned section on how the pizza is made (48 hours, 450°, 20 minutes), then the dishes people order first, each on its own colour.',
    },
    links: [
      { label: 'Visit the site', href: 'https://mesa.sahelyon.com/' },
      { label: 'View source', href: 'https://github.com/salahadin-hassen/mesa' },
    ],
  },
  {
    name: 'PULSE+',
    category: 'Frontend development & UI implementation',
    group: 'frontend',
    status: 'Live frontend case study. It runs on mock data and keeps your settings in the browser; there is no backend.',
    featured: true,
    summary:
      'A personal fitness tracking dashboard and its landing page, built to show a polished, responsive interface in light and dark themes.',
    built: [
      'A responsive dashboard from desktop down to a phone tab bar',
      'Charts for activity, heart rate, steps and sleep',
      'Component-based architecture fed by one typed data layer',
      'Bookings, meals, goals and preferences kept in localStorage',
      'Light and dark themes from design tokens',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Recharts', 'Framer Motion'],
    image: 'pulse-plus',
    source: 'pulse.sahelyon.com/dashboard',
    landing: {
      url: 'pulse.sahelyon.com',
      height: 4198,
      alt: 'The PULSE+ landing page: a “Stronger together” hero on cobalt, training programmes, how coaching works, the dashboard preview, sample member quotes and a closing call to start.',
    },
    alt: 'PULSE+ dashboard: cards for calories, heart rate, steps and sleep, an activity chart, a diet plan, and a profile panel with a calendar and scheduled sessions.',
    links: [
      { label: 'Visit the site', href: 'https://pulse.sahelyon.com/' },
      { label: 'View source', href: 'https://github.com/salahadin-hassen/Spoyr-gym' },
    ],
  },
  {
    name: 'Lead Intelligence',
    category: 'API integration & workflow automation',
    group: 'automation',
    status: 'Demo online, still in development. Some external integrations aren’t verified in production yet.',
    summary:
      'A lead intelligence system that receives, validates, deduplicates and scores incoming leads through an automated workflow, and alerts someone when a lead is worth a call.',
    built: [
      'Lead intake through an n8n webhook',
      'Validation and deduplication enforced in PostgreSQL',
      'Intent scoring by an LLM, with rule-based scoring when the LLM is unavailable',
      'Qualification and routing, with Telegram alerts for high-priority leads',
      '308 automated tests',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'n8n'],
    image: 'lead-intelligence',
    source: 'leadintel.sahelyon.com',
    landing: {
      url: 'leadintel.sahelyon.com',
      height: 4783,
      alt: 'The full LeadIntel landing page: the hero and lead inbox, the four processing rules, the six-hop request path, its stated limits, and a call to send a lead through the demo.',
    },
    alt: 'The LeadIntel homepage: the headline “Qualify every lead before it goes cold.”, buttons for the live demo and the request path, and the lead inbox below with sample counts for received, qualified, duplicate leads and the median score.',
    links: [
      { label: 'Try the demo', href: 'https://leadintel.sahelyon.com/demo' },
      { label: 'View source', href: 'https://github.com/salahadin-hassen/lead-intelligence-automation' },
    ],
  },
  {
    name: 'CatalogPulse',
    category: 'Data application & web scraping',
    group: 'automation',
    status: 'Source code. Runs against public practice sites (Books to Scrape); no live demo.',
    summary:
      'A product data extraction app that collects catalogue data, validates it, detects price and stock changes between runs, keeps a snapshot of every run, and shows it all in a dashboard. A practice project, built the way client extraction work should be.',
    built: [
      'An httpx and lxml pipeline with retries, rate limiting and a completeness check',
      'A Playwright connector for pages rendered by JavaScript',
      'Validated, de-duplicated records with history per run',
      'Price and availability change detection',
      'A React dashboard to start runs, inspect them and export CSV or JSON',
      '98 automated tests',
    ],
    stack: ['Python', 'HTTPX', 'lxml', 'Playwright', 'FastAPI', 'React', 'PostgreSQL'],
    image: 'catalogpulse',
    source: 'CatalogPulse dashboard, from the repository',
    alt: 'CatalogPulse overview: products tracked, stock, average price and changes, a timeline of extraction runs, and a table of recent runs.',
    links: [{ label: 'View source', href: 'https://github.com/salahadin-hassen/CatalogPulse' }],
  },

  // Interactive work and interfaces
  {
    name: 'Mainframe',
    category: 'Interactive experience & 3D',
    group: 'interactive',
    status: 'Live',
    summary: 'A real-time 3D needle-felted character that follows the cursor. The same character greets you at the top of this page.',
    stack: ['Three.js', 'React', 'TypeScript', 'GLSL shaders'],
    image: 'mainframe',
    alt: 'Mainframe: a felted 3D character with curly hair, round glasses and a beard on a red backdrop, beside A.R.I.A.’s greeting and buttons to pitch an idea or say hello.',
    links: lab('mainframe'),
  },
  {
    name: 'Splash Squad',
    category: '3D game development',
    group: 'interactive',
    status: 'Live',
    summary:
      'A browser-based 3D physics party game: up to four players on one screen coordinate to steer a shared swim ring through an obstacle course. Local multiplayer on keyboards and gamepads.',
    stack: ['Three.js', 'Rapier physics', 'React', 'TypeScript'],
    image: 'splash-squad',
    alt: 'Splash Squad’s start screen: four critters on a swim ring in turquoise water, with the crew list and difficulty choices.',
    links: lab('splash-squad', null),
  },
  {
    name: 'Aurai',
    category: 'Frontend development',
    group: 'frontend',
    status: 'Live',
    summary: 'A landing page for a wellness companion, built around a full-screen video hero.',
    stack: ['React', 'TypeScript', 'Tailwind', 'Video'],
    image: 'aurai',
    alt: 'Aurai’s hero: a woman floating in a pool under the headline “Your calm is always within”.',
    links: lab('aurai'),
  },
  {
    name: 'Cinematic',
    category: 'Frontend development',
    group: 'frontend',
    status: 'Live frontend prototype',
    summary: 'A streaming-inspired hero with a full-screen video background and its interface around it. A frontend piece; nothing actually streams.',
    stack: ['React', 'Vite', 'Tailwind'],
    image: 'cinematic',
    alt: 'Cinematic’s hero: dark rock towers against a red sky, with the headline “Step Through. Work Smarter.”',
    links: lab('cinematic'),
  },
  {
    name: 'Grass Footer',
    category: 'Interactive web design',
    group: 'interactive',
    status: 'Live',
    summary: 'A footer of animated grass that bends as the pointer runs through it.',
    stack: ['Canvas 2D', 'Pointer events', 'JavaScript'],
    image: 'grass-footer',
    alt: 'A website footer with a strip of green grass along its top edge.',
    links: lab('grass-footer'),
  },
  {
    name: 'Offline',
    category: 'Creative web interface',
    group: 'interactive',
    status: 'Live',
    summary: 'An experimental footer that opens onto a video-led scene.',
    stack: ['Canvas', 'WebGL', 'Video', 'JavaScript'],
    image: 'offline',
    alt: 'A footer with link columns above a grassy hill where an old computer shows colour bars.',
    links: lab('offline'),
  },
  {
    name: 'Alwayzz',
    category: 'Frontend development',
    group: 'frontend',
    status: 'Live',
    summary: 'A landing page for an on-demand creative service.',
    stack: ['React', 'Vite', 'Tailwind'],
    image: 'alwayzz',
    alt: 'Alwayzz landing page: the headline “Premium creative alwayzz on demand” on a white page with pale blue edges.',
    links: lab('alwayzz'),
  },
  {
    name: 'Equilibrium',
    category: 'Frontend development',
    group: 'frontend',
    status: 'Live',
    summary: 'A product landing page with an image-led hero.',
    stack: ['React', 'TypeScript', 'Tailwind'],
    image: 'equilibrium',
    alt: 'Equilibrium hero: a hand reaching towards a glowing orb, with the headline “Live Better, Feel Whole Every Day”.',
    links: lab('equilibrium'),
  },
  {
    name: 'Wanderful',
    category: 'Frontend development',
    group: 'frontend',
    status: 'Live',
    summary: 'A travel landing page with scroll animation.',
    stack: ['React', 'TypeScript', 'Tailwind', 'GSAP'],
    image: 'wanderful',
    alt: 'Wanderful hero: a lone traveller on a misty blue shore under the headline “Venture without edges”.',
    links: lab('wanderful'),
  },
  {
    name: 'Evolve',
    category: 'Frontend development',
    group: 'frontend',
    status: 'Live',
    summary: 'A landing page for an AI platform, with an animated canvas background.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Canvas'],
    image: 'evolve',
    alt: 'Evolve hero: “Intelligence Designed To Evolve” in a pixel-style typeface over a glowing horizon.',
    links: lab('evolve'),
  },
  {
    name: 'Vantage',
    category: 'Frontend development',
    group: 'frontend',
    status: 'Live',
    summary: 'A landing page for an analytics product, led by video.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Video'],
    image: 'vantage',
    alt: 'Vantage hero: “Stop Digging Through Dashboards” beside a pixelated red flower.',
    links: lab('vantage'),
  },
  {
    name: 'Vesper.ai',
    category: 'Frontend development',
    group: 'frontend',
    status: 'Live',
    summary: 'A landing page for AI agent infrastructure, with an animated canvas hero.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Canvas'],
    image: 'vesper',
    alt: 'Vesper.ai hero: a white wave of particles above the headline “Train AI agents on your workflows in minutes”.',
    links: lab('vesper'),
  },
  {
    name: 'JungleMind',
    category: 'Frontend development',
    group: 'frontend',
    status: 'Source code; not deployed yet.',
    summary: 'A landing page for an AI assistant: a full-screen jungle video behind a glassy prompt box, with a responsive nav and mobile menu.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Video'],
    image: 'junglemind',
    alt: 'JungleMind hero: “The thinking engine shaped for what counts.” over a misty greenhouse jungle, with a frosted prompt box asking “How do rainforests survive?”.',
    links: [{ label: 'View source', href: 'https://github.com/salahadin-hassen/Jungle-mind' }],
  },
  {
    name: 'Meadowbell',
    category: 'Creative web interface',
    group: 'frontend',
    status: 'Live',
    summary: 'A website for an animated farming series.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    image: 'meadowbell',
    alt: 'Meadowbell hero: a dog on a sunny hillside under the title “Plucky Sprout Squad”.',
    links: lab('meadowbell'),
  },
  {
    name: 'Sora-ya Tea',
    category: 'Frontend development',
    group: 'frontend',
    status: 'Live',
    summary: 'A bilingual tea shop in English and Japanese.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    image: 'sora-ya',
    alt: 'Sora-ya Tea: a row of tea tins with Japanese labels, the centre one open with roasted hojicha.',
    links: lab('sora-ya'),
  },
  {
    name: 'Planet Jumping',
    category: 'Interactive experience',
    group: 'interactive',
    status: 'Live',
    summary: 'A planet explorer drawn on canvas: jump between the planets and read about each one.',
    stack: ['Canvas 2D', 'Video', 'JavaScript'],
    image: 'planet-jumping',
    alt: 'Planet Jumping: “MARS” in huge letters, a list of planets, facts about Mars, and Earth seen from orbit.',
    links: lab('planet-jumping'),
  },

  // Working, but not finished or not yet deployed; no screenshots yet
  {
    name: 'Lead-to-Delivery',
    category: 'API integration',
    group: 'automation',
    status: 'In development, not yet deployed. Tested against simulated APIs.',
    summary:
      'When a deal is marked won in the CRM, it opens a client onboarding portal, creates the project and tasks from a template, and keeps ClickUp, Slack and Google Sheets in sync.',
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Webhooks'],
    links: [{ label: 'View source', href: 'https://github.com/salahadin-hassen/Lead-to-Delivery' }],
  },
  {
    name: 'SheetOps',
    category: 'Workflow automation',
    group: 'automation',
    status: 'In development. Tested offline and in a simulator, not yet on a live spreadsheet.',
    summary:
      'Checks a supplier’s weekly price list against the catalogue, applies the safe changes, holds risky ones for approval, and publishes the result to Google Sheets through n8n.',
    stack: ['n8n', 'JavaScript', 'Google Sheets', 'React', 'TypeScript'],
    links: [{ label: 'View source', href: 'https://github.com/salahadin-hassen/SheetOps' }],
  },
  {
    name: 'EUEE Prep',
    category: 'Full-stack application',
    group: 'full-stack',
    status: 'In development',
    summary:
      'A study app for the Ethiopian University Entrance Exam: an offline-first Flutter app, a Next.js and Supabase studio for writing questions, and a Gemini worker that drafts questions from past papers for human review.',
    stack: ['Flutter', 'Next.js', 'TypeScript', 'Supabase', 'Gemini'],
    image: 'euee-prep',
    alt: 'Four EUEE Prep app screens: home with progress per subject, the past papers for Biology, a practice question marked with the correct answer and an explanation, and the study tools menu.',
    links: [{ label: 'View source', href: 'https://github.com/salahadin-hassen/euee-prep' }],
  },
  {
    name: 'Video Downloader Bot',
    category: 'Telegram bot & automation',
    group: 'automation',
    status: 'Live',
    summary:
      'A Telegram bot that sends back TikTok, Instagram and X videos without watermarks, with audio and GIF buttons, a download queue, Telegram Stars subscriptions and a web admin dashboard.',
    stack: ['Python', 'aiogram', 'yt-dlp', 'PostgreSQL', 'Render'],
    image: 'video-downloader-bot',
    alt: 'The bot’s Telegram page: “Video Downloader – TikTok, Instagram, X”, @Video_Saver_Goatedbot, “No watermark. Send a link.” and a Start Bot button.',
    links: [
      { label: 'Open in Telegram', href: 'https://t.me/Video_Saver_Goatedbot' },
      { label: 'View source', href: 'https://github.com/salahadin-hassen/VideoDownloaderBot' },
    ],
  },
  {
    name: 'Stickerify',
    category: 'Telegram bot',
    group: 'automation',
    status: 'Built on the open-source Stickerify project.',
    summary:
      'A Telegram bot that converts images, GIFs, videos and existing stickers into the exact format Telegram stickers need. Files that already fit come back untouched; broken or unsupported ones get a clear error.',
    stack: ['Java', 'FFmpeg', 'Apache Tika', 'Docker', 'Railway'],
    flow: ['Send the bot an image, GIF, video or sticker', 'It checks the file type and converts it with FFmpeg', 'You get a sticker-ready file back', 'Forward it to @Stickers to add it to a pack'],
    links: [{ label: 'View source', href: 'https://github.com/salahadin-hassen/Stickerify' }],
  },
]

/** Merged open-source contributions. Each one links to its pull request. */
export interface Contribution {
  repo: string
  title: string
  number: number
  merged: string
  summary: string
  href: string
}

export const OPEN_SOURCE: Contribution[] = [
  {
    repo: 'python/typeshed',
    title: 'psycopg2: precise wait callback types',
    number: 16646,
    merged: '29 October 2026',
    summary:
      'get_wait_callback and set_wait_callback now carry the exact callback signature psycopg2 documents, so type checkers catch a callback with the wrong shape. Verified against psycopg2’s C source.',
    href: 'https://github.com/python/typeshed/pull/16646',
  },
  {
    repo: 'python/typeshed',
    title: 'psycopg2: typed string_types registers',
    number: 16652,
    merged: '29 October 2026',
    summary:
      'The per-connection and per-cursor string_types registers are now typed as maps from PostgreSQL type OIDs to typecasters, matching how psycopg2 builds them, instead of untyped values.',
    href: 'https://github.com/python/typeshed/pull/16652',
  },
]
