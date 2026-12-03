// All site content lives here. Values in square brackets "[…]" are placeholders to fill in.

export const PLACEHOLDER = (s: string) => `[${s}]`

export const profile = {
  name: '[First Last]',
  role: 'Software Developer',
  tagline:
    "Java / Spring Boot backend, relational databases, authentication and service integration. Bachelor's degree in computer science, Haute École d'Informatique (HEI), Madagascar.",
  defense: "Final-year project defended in November 2026.",
  location: '[City, Madagascar]',
  cv: '/cv.pdf', // drop your CV in public/cv.pdf
}

export type Project = {
  id: string
  name: string
  kind: 'Solo' | 'Team' | 'Pair' | '[Solo or team?]'
  duration: string
  summary: string
  goal: string
  role: string
  stack: string[]
}

export const projects: Project[] = [
  {
    id: 'tapakila',
    name: 'Tapakila',
    kind: 'Team',
    duration: '≈ 1 month',
    summary: 'Ticketing management application.',
    goal: "Manage ticketing: the admin interface is built with React Admin, persistence with Prisma and PostgreSQL.",
    role: 'Took part in the development. [Specify your part: modules, front or back?]',
    stack: ['Next.js', 'React Admin', 'Prisma', 'PostgreSQL'],
  },
  {
    id: 'restaurant',
    name: 'Restaurant Management',
    kind: 'Pair',
    duration: '≈ 1 month',
    summary: 'Restaurant management application.',
    goal: "Model and expose a restaurant's data through a backend, with a PostgreSQL database.",
    role: 'Developed as a pair. [Specify your share of the work]',
    stack: ['Java', 'Spring Boot', 'PostgreSQL'],
  },
  {
    id: 'presences',
    name: 'Attendance Management',
    kind: 'Solo',
    duration: '≈ 2 weeks',
    summary: 'Attendance management application.',
    goal: 'Track attendance in a Java backend application.',
    role: 'Designed and developed alone.',
    stack: ['Java', 'Spring Boot'],
  },
  {
    id: 'patrimoine',
    name: 'Wealth Management',
    kind: 'Solo',
    duration: '≈ 3 weeks',
    summary: 'Wealth management application.',
    goal: 'Manage assets through an Express API and a typed React interface, with JSON storage.',
    role: 'Designed and developed alone.',
    stack: ['React', 'TypeScript', 'Express.js', 'JSON Database'],
  },
  {
    id: 'weather',
    name: 'Weather Dashboard',
    kind: '[Solo or team?]',
    duration: '≈ 3 weeks',
    summary: 'Weather data dashboard.',
    goal: 'Analyse and visualise weather data in a React dashboard fed by Python.',
    role: '[Specify your part: Python analysis, React interface?]',
    stack: ['React.js', 'Python'],
  },
]

export type Application = {
  name: string
  intro: string
  points: string[]
  stack: string[]
}

export const experience = {
  company: 'Numer',
  type: 'Work-study (alternance)',
  period: '[Period: start – end]',
  note: "I contributed to the development and maintenance of these applications within a team; I did not design them alone.",
  apps: [
    {
      name: 'Asa',
      intro: 'Business application: development and maintenance.',
      points: [
        "Java 21 / Spring Boot backend with Thymeleaf views.",
        "PostgreSQL database hosted on Neon.",
        "Authentication delegated to Casdoor via OAuth2.",
        "Worked on several modules: missions, mission executions, financial plans, financial management and payroll-related features.",
      ],
      stack: ['Java 21', 'Spring Boot', 'Thymeleaf', 'PostgreSQL', 'Neon', 'Casdoor', 'OAuth2', 'Gradle', 'Git'],
    },
    {
      name: 'Vola',
      intro: 'Spring Boot application focused on security and integration.',
      points: [
        "Implemented and configured security mechanisms with Spring Security.",
        "API Key authentication.",
        "Login and Payments endpoints.",
        "Integration with AWS API Gateway and AWS Lambda.",
      ],
      stack: ['Spring Boot', 'Spring Security', 'API Key', 'AWS API Gateway', 'AWS Lambda'],
    },
  ] as Application[],
}

// `usedIn`: project or application names. A technology with none is not yet linked to a project.
export const stack: { group: string; items: { name: string; usedIn: string[] }[] }[] = [
  {
    group: 'Backend',
    items: [
      { name: 'Java', usedIn: ['Asa', 'Restaurant Management', 'Attendance Management'] },
      { name: 'Spring Boot', usedIn: ['Asa', 'Vola', 'Restaurant Management', 'Attendance Management'] },
      { name: 'NestJS', usedIn: [] },
      { name: 'Express.js', usedIn: ['Wealth Management'] },
      { name: 'Python', usedIn: ['Weather Dashboard'] },
    ],
  },
  {
    group: 'Frontend',
    items: [
      { name: 'React.js', usedIn: ['Tapakila', 'Wealth Management', 'Weather Dashboard'] },
      { name: 'Next.js', usedIn: ['Tapakila'] },
      { name: 'TypeScript', usedIn: ['Wealth Management'] },
    ],
  },
  {
    group: 'Data',
    items: [
      { name: 'PostgreSQL', usedIn: ['Asa', 'Tapakila', 'Restaurant Management'] },
      { name: 'Prisma', usedIn: ['Tapakila'] },
      { name: 'JSON Database', usedIn: ['Wealth Management'] },
    ],
  },
  {
    group: 'Tools',
    items: [
      { name: 'Git / GitHub', usedIn: ['Asa'] },
      { name: 'Gradle', usedIn: ['Asa'] },
      { name: 'Postman', usedIn: [] },
      { name: 'Docker', usedIn: [] },
      { name: 'VS Code', usedIn: [] },
    ],
  },
]

// Don't invent URLs: set `href` once you have them.
export const contacts: { label: string; value: string; href?: string }[] = [
  { label: 'E-mail', value: '[your email address]' },
  { label: 'GitHub', value: '[GitHub link]' },
  { label: 'LinkedIn', value: '[LinkedIn link]' },
]

export const defense = {
  title: 'Final-year project defense',
  date: 'November 2026',
  detail: "Haute École d'Informatique (HEI), Madagascar. [Project topic: to fill in]",
}

export const education = [
  {
    title: "Bachelor's degree in computer science",
    place: "Haute École d'Informatique (HEI), Madagascar",
    period: '[Years: start – 2026]',
    detail: 'Academic projects as a team, in pairs and solo (see Projects). Final-year project defended in November 2026.',
  },
]

// `href`: link or file of the document, add it when you have it (e.g. /docs/orange-certificate.pdf).
export const certifications: { title: string; issuer: string; detail: string; date: string; href?: string }[] = [
  { title: 'End-of-training certificate', issuer: 'Orange', detail: '[Training title]', date: '[Date]' },
  { title: 'picoCTF 2026 certificate', issuer: 'picoCTF', detail: '[Specify: participation, categories, ranking… only what is on the certificate]', date: '2026' },
]
