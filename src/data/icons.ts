// Slugs Devicon (v2.16.0). Les technologies absentes (Casdoor, Neon, OAuth2…) s'affichent en texte.
const slugs: Record<string, string> = {
  Java: 'java', 'Java 21': 'java', 'Spring Boot': 'spring', 'Spring Security': 'spring', NestJS: 'nestjs',
  'Express.js': 'express', Python: 'python', 'React.js': 'react', React: 'react', 'Next.js': 'nextjs',
  TypeScript: 'typescript', PostgreSQL: 'postgresql', Prisma: 'prisma', 'Git / GitHub': 'github', Git: 'git',
  Gradle: 'gradle', Postman: 'postman', Docker: 'docker', 'VS Code': 'vscode',
}
export const iconUrl = (name: string) =>
  slugs[name] && `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${slugs[name]}/${slugs[name]}-original.svg`

const contactSlugs: Record<string, string> = { GitHub: 'github/github-original', LinkedIn: 'linkedin/linkedin-plain' }
export const contactIcon = (label: string) =>
  contactSlugs[label] && `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${contactSlugs[label]}.svg`
