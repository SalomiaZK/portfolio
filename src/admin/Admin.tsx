import { useEffect, useState } from 'react'
import { defaults } from '../data/content'

type Json = string | number | boolean | null | Json[] | { [k: string]: Json }
type Obj = { [k: string]: Json }

const TOKEN_KEY = 'admin-token'
const LONG = new Set(['tagline', 'note', 'detail', 'goal', 'summary', 'intro'])
const UPLOAD = new Set(['cv', 'photo', 'href'])
// Listes d'objets (les autres listes sont des listes de textes).
const OBJECT_LISTS = new Set(['links', 'contacts', 'education', 'certifications', 'apps', 'projects', 'stack', 'items'])

const labelOf = (k: string) => k.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase())
const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v))

// Modèle vide d'un élément, d'après un exemple existant.
const blank = (v: Json): Json =>
  typeof v === 'string' ? '' : typeof v === 'boolean' ? false : typeof v === 'number' ? 0
  : Array.isArray(v) ? [] : v && typeof v === 'object'
    ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'id' ? Math.random().toString(36).slice(2, 8) : blank(x)]))
    : null

async function api(path: string, init: RequestInit = {}) {
  const token = sessionStorage.getItem(TOKEN_KEY)
  const res = await fetch(path, { ...init, headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(init.headers ?? {}) } })
  const body = await res.json().catch(() => ({}))
  if (!res.ok) throw Object.assign(new Error(body.error || res.statusText), { status: res.status })
  return body
}

function FileButton({ onUrl }: { onUrl: (url: string) => void }) {
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  return (
    <label className="a-file">
      {busy ? 'Uploading…' : 'Upload file'}
      <input
        type="file" accept=".pdf,.png,.jpg,.jpeg,.webp" hidden
        onChange={async (e) => {
          const f = e.target.files?.[0]
          if (!f) return
          setBusy(true); setErr('')
          try {
            const r = await api(`/api/upload?name=${encodeURIComponent(f.name)}`, { method: 'POST', body: f, headers: { 'Content-Type': 'application/octet-stream' } })
            onUrl(r.url)
          } catch (x) { setErr((x as Error).message) }
          setBusy(false); e.target.value = ''
        }}
      />
      {err && <span className="a-err">{err}</span>}
    </label>
  )
}

// Éditeur générique : les champs se déduisent de la forme des données (textes, cases, listes, objets).
function Field({ k, v, def, onChange }: { k: string; v: Json; def: Json | undefined; onChange: (v: Json) => void }) {
  if (typeof v === 'boolean') {
    return <label className="a-row a-check"><input type="checkbox" checked={v} onChange={(e) => onChange(e.target.checked)} /> {labelOf(k)}</label>
  }
  if (typeof v === 'string' || typeof v === 'number') {
    const long = typeof v === 'string' && (LONG.has(k) || v.length > 60)
    return (
      <label className="a-row">
        <span>{labelOf(k)}</span>
        {long
          ? <textarea rows={3} value={v} onChange={(e) => onChange(e.target.value)} />
          : <input type={typeof v === 'number' ? 'number' : 'text'} value={v} onChange={(e) => onChange(typeof v === 'number' ? Number(e.target.value) : e.target.value)} />}
        {UPLOAD.has(k) && <FileButton onUrl={onChange} />}
      </label>
    )
  }
  if (Array.isArray(v)) {
    const sample = (Array.isArray(def) ? def[0] : undefined) ?? v[0]
    const objects = typeof sample !== 'string' && OBJECT_LISTS.has(k) // 'stack' est une liste d'objets en haut niveau, de textes dans apps[]
    const move = (i: number, d: number) => {
      const next = [...v]; const j = i + d
      if (j < 0 || j >= next.length) return
      ;[next[i], next[j]] = [next[j], next[i]]; onChange(next)
    }
    return (
      <fieldset className="a-group">
        <legend>{labelOf(k)} <small>({v.length})</small></legend>
        {v.map((item, i) => (
          <div key={i} className={objects ? 'a-item' : 'a-item a-inline'}>
            <div className="a-item-body">
              {objects
                ? <Fields value={item as Obj} def={(Array.isArray(def) ? def[0] : undefined) as Obj | undefined} onChange={(n) => onChange(v.map((x, j) => (j === i ? n : x)))} />
                : <input type="text" value={String(item)} onChange={(e) => onChange(v.map((x, j) => (j === i ? e.target.value : x)))} />}
            </div>
            <div className="a-tools">
              <button type="button" onClick={() => move(i, -1)} aria-label="Move up" disabled={i === 0}>↑</button>
              <button type="button" onClick={() => move(i, 1)} aria-label="Move down" disabled={i === v.length - 1}>↓</button>
              <button type="button" className="danger" onClick={() => confirm('Delete this item?') && onChange(v.filter((_, j) => j !== i))}>Delete</button>
            </div>
          </div>
        ))}
        <button type="button" className="a-add" onClick={() => onChange([...v, objects ? blank(sample ?? {}) : ''])}>+ Add</button>
      </fieldset>
    )
  }
  if (v && typeof v === 'object') {
    return (
      <fieldset className="a-group">
        <legend>{labelOf(k)}</legend>
        <Fields value={v} def={def as Obj | undefined} onChange={onChange} />
      </fieldset>
    )
  }
  return null
}

function Fields({ value, def, onChange }: { value: Obj; def: Obj | undefined; onChange: (v: Obj) => void }) {
  return (
    <>
      {Object.entries(value).filter(([k]) => k !== 'id').map(([k, v]) => (
        <Field key={k} k={k} v={v} def={def?.[k]} onChange={(n) => onChange({ ...value, [k]: n })} />
      ))}
    </>
  )
}

function Login({ onDone }: { onDone: () => void }) {
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  return (
    <form className="a-login" onSubmit={async (e) => {
      e.preventDefault(); setErr('')
      try {
        const r = await api('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: pw }) })
        sessionStorage.setItem(TOKEN_KEY, r.token); onDone()
      } catch (x) { setErr((x as Error).message) }
    }}>
      <h1>Admin</h1>
      <label className="a-row"><span>Password</span><input type="password" autoFocus autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} /></label>
      <button className="a-save" type="submit">Log in</button>
      {err && <p className="a-err" role="alert">{err}</p>}
      <a href="/">← Back to the site</a>
    </form>
  )
}

export default function Admin() {
  const [authed, setAuthed] = useState(() => Boolean(sessionStorage.getItem(TOKEN_KEY)))
  const [content, setContent] = useState<Obj | null>(null)
  const [tab, setTab] = useState('profile')
  const [status, setStatus] = useState('')
  const [dirty, setDirty] = useState(false)

  useEffect(() => {
    document.title = 'Admin'
    const t = localStorage.getItem('theme'); if (t) document.documentElement.dataset.theme = t
  }, [])
  useEffect(() => {
    if (!authed) return
    api('/api/content').then(setContent).catch(() => setContent(clone(defaults) as unknown as Obj))
  }, [authed])
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => { if (dirty) e.preventDefault() }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  if (!authed) return <Login onDone={() => setAuthed(true)} />
  if (!content) return <p className="a-loading">Loading…</p>

  const save = async () => {
    setStatus('Saving…')
    try {
      await api('/api/content', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(content) })
      setStatus('Saved ✓'); setDirty(false)
    } catch (x) {
      const e = x as Error & { status?: number }
      if (e.status === 401) { sessionStorage.removeItem(TOKEN_KEY); setAuthed(false) }
      setStatus(`Error: ${e.message}`)
    }
  }
  const tabs = Object.keys(content)

  return (
    <div className="admin">
      <header className="a-bar">
        <strong>Admin</strong>
        <a href="/" target="_blank" rel="noreferrer">View site ↗</a>
        <span className="a-status" role="status">{dirty && !status.startsWith('Saving') ? 'Unsaved changes' : status}</span>
        <button className="a-save" onClick={save} disabled={!dirty}>Save</button>
        <button onClick={() => { sessionStorage.removeItem(TOKEN_KEY); setAuthed(false) }}>Log out</button>
      </header>
      <nav className="a-tabs" aria-label="Sections">
        {tabs.map((t) => <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>{labelOf(t)}</button>)}
      </nav>
      <main className="a-main">
        <Field
          key={tab} k={tab} v={content[tab]} def={(defaults as unknown as Obj)[tab]}
          onChange={(n) => { setContent({ ...content, [tab]: n }); setDirty(true); setStatus('') }}
        />
      </main>
    </div>
  )
}
