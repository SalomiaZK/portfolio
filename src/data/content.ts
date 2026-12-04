// Contenu par défaut du site : src/data/content.json.
// Quand le serveur est lancé, le site charge le contenu édité depuis /api/content (espace /admin).
// Les valeurs entre crochets "[…]" sont des placeholders à compléter.
import data from './content.json'

export interface Project {
  id: string
  name: string
  kind: string
  duration: string
  summary: string
  goal: string
  role: string
  stack: string[]
  links?: { label: string; href: string }[]
}
export interface Application { name: string; intro: string; highlight?: string; points: string[]; stack: string[] }
export interface StackItem { name: string; usedIn: string[]; orbit?: boolean }
export interface Content {
  profile: { name: string; role: string; photo: string; cv: string }
  contacts: { label: string; value: string; href?: string }[]
  education: { title: string; place: string; period: string; detail: string }[]
  defense: { title: string; date: string; detail: string }
  certifications: { title: string; issuer: string; detail: string; date: string; href?: string; image?: string }[]
  experience: { company: string; type: string; period: string; note: string; apps: Application[] }
  projects: Project[]
  stack: { group: string; items: StackItem[] }[]
}

export const defaults = data as Content

// Évite les liens javascript: venant du contenu édité.
export const safeHref = (h?: string) => (h && /^(https?:\/\/|mailto:|\/(?!\/))/.test(h) ? h : undefined)
