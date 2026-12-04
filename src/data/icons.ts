// Slugs Devicon (v2.16.0). Les technologies sans icône (Casdoor, Neon, OAuth2, API Key, React Admin) s'affichent en texte neutre.
const slugs: Record<string, string> = {
  Java: 'java', 'Java 21': 'java', 'Spring Boot': 'spring', 'Spring Security': 'spring', NestJS: 'nestjs',
  'Express.js': 'express', Python: 'python', 'React.js': 'react', React: 'react', 'Next.js': 'nextjs',
  TypeScript: 'typescript', PostgreSQL: 'postgresql', Prisma: 'prisma', 'Git / GitHub': 'github', Git: 'git',
  Gradle: 'gradle', Postman: 'postman', Docker: 'docker', 'VS Code': 'vscode',
}
// Icônes absentes de Devicon : Simple Icons (Thymeleaf en couleur, les autres en monochrome).
const extra: Record<string, string> = {
  Thymeleaf: 'https://cdn.simpleicons.org/thymeleaf',
  'AWS Lambda': 'https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/awslambda.svg',
  'AWS API Gateway': 'https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/amazonapigateway.svg',
  'JSON Database': 'https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/json.svg',
}
export const iconUrl = (name: string) =>
  extra[name] ?? (slugs[name] && `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${slugs[name]}/${slugs[name]}-original.svg`)

const contactSlugs: Record<string, string> = { GitHub: 'github/github-original', LinkedIn: 'linkedin/linkedin-plain' }
const simple = (n: string) => `https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/${n}.svg`
const contactUrls: Record<string, string> = { Facebook: simple('facebook'), Instagram: simple('instagram') }
export const contactIcon = (label: string) =>
  contactUrls[label] ?? (contactSlugs[label] && `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${contactSlugs[label]}.svg`)
