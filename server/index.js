// Serveur du portfolio : API de contenu, espace admin (mot de passe), envoi de fichiers, et site compilé.
// Lancer : ADMIN_PASSWORD=... node server/index.js   (ou via .env, voir .env.example)
import crypto from 'node:crypto'
import { existsSync } from 'node:fs'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'

const here = path.dirname(fileURLToPath(import.meta.url))
const dataFile = path.join(here, 'data', 'content.json')
const seedFile = path.join(here, '..', 'src', 'data', 'content.json')
const uploadDir = path.join(here, 'uploads')
const dist = path.join(here, '..', 'dist')
const PORT = Number(process.env.PORT) || 3001
const PASSWORD = process.env.ADMIN_PASSWORD

if (!PASSWORD || PASSWORD.length < 8) {
  console.warn('ADMIN_PASSWORD missing or shorter than 8 characters: admin login is disabled.')
}

await fs.mkdir(path.dirname(dataFile), { recursive: true })
await fs.mkdir(uploadDir, { recursive: true })
if (!existsSync(dataFile)) await fs.copyFile(seedFile, dataFile)

// --- sessions (en mémoire, 12 h) et limite d'essais de connexion ---
const sessions = new Map()
const attempts = new Map()
const sha = (s) => crypto.createHash('sha256').update(s).digest()

const requireAuth = (req, res, next) => {
  const token = (req.headers.authorization || '').replace(/^Bearer /, '')
  const expires = sessions.get(token)
  if (!expires || expires < Date.now()) return res.status(401).json({ error: 'Unauthorized' })
  next()
}

// --- validation du contenu envoyé par l'admin ---
const SHAPE = {
  profile: 'object', contacts: 'array', education: 'array', defense: 'object',
  certifications: 'array', experience: 'object', projects: 'array', stack: 'array',
}
const URL_KEYS = new Set(['href', 'cv', 'photo'])
const SAFE_URL = /^(https?:\/\/|mailto:|\/(?!\/))/

function check(value, key = '') {
  if (typeof value === 'string') {
    if (value.length > 5000) return `${key}: too long`
    if (URL_KEYS.has(key) && value && !SAFE_URL.test(value)) return `${key}: must start with https://, mailto: or /`
    return null
  }
  if (Array.isArray(value)) return value.map((v) => check(v, key)).find(Boolean) ?? null
  if (value && typeof value === 'object') {
    return Object.entries(value).map(([k, v]) => check(v, k)).find(Boolean) ?? null
  }
  return typeof value === 'boolean' || typeof value === 'number' ? null : `${key}: unsupported value`
}

function validate(c) {
  if (!c || typeof c !== 'object' || Array.isArray(c)) return 'Content must be an object'
  for (const [k, type] of Object.entries(SHAPE)) {
    const v = c[k]
    if (type === 'array' ? !Array.isArray(v) : !(v && typeof v === 'object' && !Array.isArray(v))) return `"${k}" must be an ${type}`
  }
  return check(c)
}

const app = express()
app.disable('x-powered-by')
app.use('/api', express.json({ limit: '1mb' }))

app.get('/api/content', async (_req, res) => {
  res.json(JSON.parse(await fs.readFile(dataFile, 'utf8')))
})

app.post('/api/login', (req, res) => {
  const now = Date.now()
  const a = attempts.get(req.ip)
  if (a && a.count >= 5 && now < a.reset) return res.status(429).json({ error: 'Too many attempts, try again in a minute.' })
  const given = String(req.body?.password ?? '')
  const ok = Boolean(PASSWORD) && PASSWORD.length >= 8 && crypto.timingSafeEqual(sha(given), sha(PASSWORD))
  if (!ok) {
    attempts.set(req.ip, { count: a && now < a.reset ? a.count + 1 : 1, reset: a && now < a.reset ? a.reset : now + 60_000 })
    return res.status(401).json({ error: 'Wrong password' })
  }
  attempts.delete(req.ip)
  const token = crypto.randomBytes(32).toString('hex')
  sessions.set(token, now + 12 * 3600_000)
  res.json({ token })
})

app.put('/api/content', requireAuth, async (req, res) => {
  const error = validate(req.body)
  if (error) return res.status(400).json({ error })
  const tmp = `${dataFile}.tmp`
  await fs.writeFile(tmp, JSON.stringify(req.body, null, 2))
  await fs.rename(tmp, dataFile) // écriture atomique
  res.json({ ok: true })
})

const EXTENSIONS = new Set(['.pdf', '.png', '.jpg', '.jpeg', '.webp'])
app.post('/api/upload', requireAuth, express.raw({ type: () => true, limit: '10mb' }), async (req, res) => {
  const original = String(req.query.name ?? '')
  const ext = path.extname(original).toLowerCase()
  if (!EXTENSIONS.has(ext) || !Buffer.isBuffer(req.body) || !req.body.length) {
    return res.status(400).json({ error: 'Allowed files: pdf, png, jpg, jpeg, webp (max 10 MB)' })
  }
  const base = path.basename(original, ext).replace(/[^a-z0-9-]+/gi, '-').slice(0, 40) || 'file'
  const file = `${Date.now()}-${base}${ext}`
  await fs.writeFile(path.join(uploadDir, file), req.body)
  res.json({ url: `/uploads/${file}` })
})

app.use('/uploads', express.static(uploadDir, { setHeaders: (res) => res.set('X-Content-Type-Options', 'nosniff') }))

// Site compilé (npm run build) servi par le même serveur ; /admin et les autres routes renvoient index.html.
if (existsSync(dist)) {
  app.use(express.static(dist))
  app.use((req, res, next) => (req.path.startsWith('/api') ? next() : res.sendFile(path.join(dist, 'index.html'))))
}

app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(err.status || 500).json({ error: err.status ? err.message : 'Server error' })
})

app.listen(PORT, () => console.log(`Portfolio server on http://localhost:${PORT}`))
