export const personal = {
  name: 'Sanika Surse',
  firstName: 'Sanika',
  tagline: 'I build interfaces that feel fast, thoughtful, and alive.',
  role: 'Frontend engineer',
  location: 'Dubai, UAE',
  email: 'sanika.surse@gmail.com',
  phone: '+971 0557512902',
  linkedin: 'https://www.linkedin.com/in/sanika-surse-35b248165/',
}

export const intro = `Hey — I'm Sanika. For the past six years I've been crafting web experiences at Intuit, helping teams ship products used by millions on QuickBooks and TurboTax. I care deeply about performance, clean architecture, and the small details that make software feel human.`

export const aboutParagraphs = [
  `I grew from intern to senior engineer by owning hard problems — developer platforms, release tooling, performance systems — and staying curious about how things work under the hood.`,
  `These days I'm based in Dubai, exploring what's next. I love mentoring, collaborating across design and product, and pushing the boundaries of what frontend can do — including AI-powered interfaces and real-time experiences.`,
]

export const workItems = [
  {
    title: 'Developer platforms',
    description:
      'Built internal portals that help hundreds of engineers configure apps, ship plugins, and release with confidence — turning days of setup into minutes.',
    emoji: '⚡',
  },
  {
    title: 'Performance & quality',
    description:
      'Created insights tools and PR guardrails that catch regressions before they ship — because fast software is a feature, not an afterthought.',
    emoji: '🎯',
  },
  {
    title: 'Shipping at scale',
    description:
      'Designed rollout systems with percentage-based releases and one-click rollbacks — so teams can move fast without breaking things.',
    emoji: '🚀',
  },
]

export const interests = [
  'React & Next.js',
  'Design systems',
  'Core Web Vitals',
  'AI chat UX',
  'Mentoring',
  'Open source',
  'TypeScript',
  'Micro-frontends',
  'Real-time streaming',
  'Coffee ☕',
]

export const currently = [
  'Exploring the UAE tech scene',
  'Building with AI interfaces',
  'Learning what great DX looks like',
]

export interface Project {
  title: string
  company: string
  period: string
  description: string
  highlights: string[]
  tags: string[]
  personal?: boolean
  github?: string
  liveUrl?: string
}

export const projects: Project[] = [
  {
    title: 'Social Support Application Portal',
    company: 'Personal Project',
    period: '2025',
    description:
      'A multi-step social welfare application portal with English/Arabic (RTL) support, local progress saving, and OpenAI-powered writing assistance on the Situation step.',
    highlights: [
      'Multi-step form with bilingual UI and RTL layout support',
      'Local progress saving so applicants can resume later',
      'Help Me Write feature powered by OpenAI Chat Completions API',
    ],
    tags: ['React', 'TypeScript', 'OpenAI API', 'RTL', 'Form UX', 'App Router'],
    personal: true,
    github: 'https://github.com/Sanika1998/xdigit-assignment',
    liveUrl: 'https://xdigit-assignment-eight.vercel.app',
  },
  {
    title: 'App Insights Portal & PR Guardrails',
    company: 'Intuit',
    period: '2024 – 2026',
    description:
      'A performance insights portal and Chrome extension that helps engineering teams monitor Core Web Vitals, bundle size, and interaction timing across all web apps.',
    highlights: [
      'Reduced debug time by ~30% with simulated production monitoring',
      'Automated PR guardrails cut pre-release defects by ~25%',
      'Improved scores across 10+ QuickBooks and TurboTax routes',
    ],
    tags: ['React', 'TypeScript', 'Core Web Vitals', 'Chrome Extension'],
  },
  {
    title: 'Release Management Portal',
    company: 'Intuit',
    period: '2024 – 2026',
    description:
      'The company-wide release system for all plugins — with percentage-based rollouts, one-click rollback, and approval gates wired into CI/CD.',
    highlights: [
      'Sole release mechanism for every plugin in the organisation',
      'Reduced MTTR by ~40% with structured lifecycle workflows',
      'Migrated all existing plugins to the new system',
    ],
    tags: ['React', 'TypeScript', 'CI/CD', 'Release Engineering'],
  },
  {
    title: 'Web App Configuration Portal',
    company: 'Intuit',
    period: '2021 – 2024',
    description:
      'The central hub for managing domain settings, plugin registration, routes, API keys, and authentication for every application across Intuit.',
    highlights: [
      'Cut application setup time from days to 15 minutes',
      'Eliminated manual infrastructure changes during incidents',
    ],
    tags: ['React', 'GraphQL', 'Developer Platform', 'Redux'],
  },
  {
    title: 'Web App Creation Flow',
    company: 'Intuit',
    period: '2021 – 2024',
    description:
      'A guided onboarding flow that provisions a fully working web app end-to-end — domain, routes, plugins, and auth — in minutes.',
    highlights: [
      'Production-ready apps from a single self-serve interface',
      'Built reusable component library with product and design teams',
    ],
    tags: ['React', 'GraphQL', 'Form UX', 'Validation'],
  },
  {
    title: 'Plugin Creation Flow',
    company: 'Intuit',
    period: '2020 – 2021',
    description:
      'The sole mechanism for registering, configuring, and publishing plugins — with automated CI/CD setup via GitHub and Jenkins.',
    highlights: [
      'Reduced plugin onboarding from days to under 5 minutes',
      'Led migration of all existing plugins to the new system',
      'Increased test coverage by ~20% with Jest and RTL',
    ],
    tags: ['React', 'TypeScript', 'Jest', 'Jenkins'],
  },
]

export const education = {
  degree: 'Bachelor of Technology, Information Technology',
  institution: 'Indian Institute of Information Technology, Allahabad',
  location: 'Prayagraj, India',
  period: '2016 – 2020',
  cgpa: '8.65 / 10',
}
