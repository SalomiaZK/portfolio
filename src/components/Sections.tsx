import { useEffect, useState } from 'react'
import { safeHref } from '../data/content'
import { useContent } from '../data/useContent'
import { contactIcon, iconUrl } from '../data/icons'
import { Ph } from './Ph'

const NAV = [['top', 'Home'], ['about', 'Journey'], ['stack', 'Stack'], ['experience', 'Experience'], ['projects', 'Projects'], ['contact', 'Contact']]

export function Header() {
  const { profile } = useContent()
  const [active, setActive] = useState('top')
  const [scrolled, setScrolled] = useState(false)
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light')
  const toggleTheme = () => {
    const next = !light
    setLight(next)
    document.documentElement.dataset.theme = next ? 'light' : 'dark'
    try { localStorage.setItem('theme', next ? 'light' : 'dark') } catch { /* private mode */ }
  }
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    NAV.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el) })
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])
  return (
    <header className={`topbar${scrolled ? ' scrolled' : ''}`}>
      <a href="#top" className="logo"><Ph>{profile.name}</Ph></a>
      <nav aria-label="Main navigation">
        <ul>
          {NAV.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{label}</a></li>
          ))}
        </ul>
      </nav>
      <button className="theme-toggle" onClick={toggleTheme} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'} title={light ? 'Dark mode' : 'Light mode'}>{light ? '☾' : '☀'}</button>
    </header>
  )
}

const Spark = ({ className }: { className: string }) => (
  <svg className={`spark ${className}`} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" /></svg>
)

export function ContactIcons({ big }: { big?: boolean }) {
  const { contacts } = useContent()
  return (
    <ul className={`contact-icons${big ? ' big' : ''}`} aria-label="Contacts">
      {contacts.map((c) => {
        const url = contactIcon(c.label)
        const inner = url ? <img src={url} alt="" width="22" height="22" /> : <span aria-hidden="true">✉</span>
        return (
          <li key={c.label}>
            {safeHref(c.href)
              ? <a href={safeHref(c.href)} aria-label={c.label} title={c.label}>{inner}</a>
              : <span className="off" title={`${c.label}: to be filled in`} role="img" aria-label={`${c.label}: to be filled in`}>{inner}</span>}
          </li>
        )
      })}
    </ul>
  )
}

export function Hero() {
  const { profile, projects, experience, certifications } = useContent()
  const stats = [
    [projects.length, 'projects'],
    [experience.apps.length, `apps at ${experience.company}`],
    [certifications.length, 'certificates'],
  ]
  return (
    <section id="top" className="band hero" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-info">
        <p className="hi">Hi, I am</p>
        <h1 id="hero-title"><Ph>{profile.name}</Ph></h1>
        <p className="role"><span className="hl">{profile.role}</span></p>
        <ContactIcons />
        <a className="btn" href={safeHref(profile.cv)} download>Download my CV</a>
        <dl className="stats-card">
          {stats.map(([n, label]) => <div key={label}><dd>{n}</dd><dt>{label}</dt></div>)}
        </dl>
        </div>
        <div className="portrait-wrap">
          <Spark className="s1" /><Spark className="s2" /><Spark className="s3" />
          <img className="portrait" src={safeHref(profile.photo)} alt="Portrait" width="260" height="290" />
        </div>
      </div>
    </section>
  )
}

function Band({ id, tone, title, children }: { id: string; tone: string; title: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} className={`band ${tone}`} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <h2 id={`${id}-title`}>{title}</h2>
        {children}
      </div>
    </section>
  )
}

export function Tech({ name, label }: { name: string; label?: boolean }) {
  const url = iconUrl(name)
  return url ? (
    <li className="tech" title={name}>
      <img src={url} alt={name} width="28" height="28" loading="lazy" />
      {label && <span>{name}</span>}
    </li>
  ) : (
    <li className="tech txt" title={name}>{name}</li>
  )
}

const Tags = ({ items }: { items: string[] }) => (
  <ul className="tags" aria-label="Technologies">{items.map((t) => <Tech key={t} name={t} />)}</ul>
)

export function About() {
  const { education, defense, certifications } = useContent()
  return (
    <Band id="about" tone="band-magenta" title={<>My <span className="hl">journey</span></>}>
      {education.map((e) => (
        <div key={e.title} className="formation">
          <div>
            <h3>{e.title}</h3>
            <span className="idx">Education</span>
          </div>
          <div className="formation-meta">
            <p>{e.place}</p>
            <p><Ph>{e.period}</Ph></p>
          </div>
        </div>
      ))}
      <div className="certs">
        <details className="card">
          <summary><h4>{defense.title}</h4><span className="idx">{defense.date}</span></summary>
          <p className="small"><Ph>{defense.detail}</Ph></p>
        </details>
        {certifications.map((c) => (
          <details key={c.title} className="card">
            <summary><h4>{c.title}</h4><span className="idx">{c.issuer} · <Ph>{c.date}</Ph></span></summary>
            <p className="small"><Ph>{c.detail}</Ph></p>
            {safeHref(c.href) ? <a href={safeHref(c.href)}>View document</a> : <p className="small"><Ph>[document link or PDF]</Ph></p>}
          </details>
        ))}
      </div>
    </Band>
  )
}

export function Projects() {
  const { projects } = useContent()
  const [all, setAll] = useState(false)
  const shown = all ? projects : projects.slice(0, 4)
  return (
    <Band id="projects" tone="band-indigo" title={<>My <span className="hl">projects</span> <small>academic · HEI</small></>}>
      <div className="tiles">
        {shown.map((p) => (
          <details key={p.id} className="card">
            <summary>
              <h4>{p.name}</h4>
              <p className="small">{p.summary}</p>
              <span className="idx"><Ph>{p.kind}</Ph></span>
              <Tags items={p.stack} />
            </summary>
            <dl className="p-details">
              <div><dt title="Goal"><DetailIcon d={DETAIL_ICONS.goal} label="Goal" /></dt><dd>{p.goal}</dd></div>
              <div><dt title="My role"><DetailIcon d={DETAIL_ICONS.role} label="My role" /></dt><dd><Ph>{p.role}</Ph></dd></div>
              <div><dt title="Duration"><DetailIcon d={DETAIL_ICONS.duration} label="Duration" /></dt><dd>{p.duration}</dd></div>
            </dl>
          </details>
        ))}
      </div>
      {projects.length > 4 && (
        <button className="btn btn-ghost more" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'See less' : 'See more'}</button>
      )}
    </Band>
  )
}

const DETAIL_ICONS = {
  goal: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r=".8" /></>,
  role: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" /></>,
  duration: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
}
const DetailIcon = ({ d, label }: { d: React.ReactNode; label: string }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={label}>{d}</svg>
)

const AppIcon = ({ index }: { index: number }) => (
  <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {index % 2 === 0
      ? <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M3 13h18" /></>
      : <><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></>}
  </svg>
)

export function Experience() {
  const e = useContent().experience
  return (
    <Band id="experience" tone="band-ivory" title={<>My <span className="hl">experience</span></>}>
      <p className="meta">{e.company} · {e.type} · <Ph>{e.period}</Ph></p>
      <p className="lede">{e.note}</p>
      <div className="apps">
        {e.apps.map((a, i) => (
          <article key={a.name} className="long">
            <div className="app-icon"><AppIcon index={i} /></div>
            <div className="long-body">
              <h3>{a.name}</h3>
              <p>{a.intro}</p>
              <details>
                <summary>See details</summary>
                <ul className="points">{a.points.map((x) => <li key={x}>{x}</li>)}</ul>
              </details>
            </div>
            <Tags items={a.stack} />
          </article>
        ))}
      </div>
    </Band>
  )
}

const Icon = ({ name, size }: { name: string; size: number }) =>
  iconUrl(name)
    ? <img src={iconUrl(name)} alt="" width={size} height={size} loading="lazy" />
    : <b className="glyph" aria-hidden="true" style={size > 40 ? { width: '4.2rem', height: '4.2rem' } : undefined}>{'{ }'}</b>

// Technologies marked "orbit" in the admin fill three rows (5, 4, 3); the others float around them.
const ROWS = [5, 4, 3]

export function Stack() {
  const { stack } = useContent()
  const all = stack.flatMap((g) => g.items)
  const main = all.filter((i) => i.orbit).slice(0, 12)
  const rest = all.filter((i) => !main.includes(i))
  const rows: (typeof main)[] = []
  let at = 0
  for (const n of ROWS) { rows.push(main.slice(at, at + n)); at += n }
  let k = 0
  return (
    <Band id="stack" tone="band-space" title={<>My <span className="hl">stack</span></>}>
      <div className="orbit">
        {rows.filter((row) => row.length).map((row, r) => (
          <ul key={r} className="orbit-row" aria-label={`Technologies, row ${r + 1}`}>
            {row.map((it) => (
              <li key={it.name} className="planet" tabIndex={0} style={{ '--i': k++ } as React.CSSProperties}>
                <Icon name={it.name} size={44} />
                <strong>{it.name}</strong>
                <span>{it.usedIn.length ? it.usedIn.join(' · ') : <Ph>[to be linked]</Ph>}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <div className="drifters">
        {rest.map((it, n) => (
          <div key={it.name} className={`planet small d${n % 4}`} tabIndex={0} style={{ '--i': n + 3 } as React.CSSProperties}>
            <Icon name={it.name} size={32} />
            <strong>{it.name}</strong>
            <span>{it.usedIn.length ? it.usedIn.join(' · ') : <Ph>[to be linked]</Ph>}</span>
          </div>
        ))}
      </div>
    </Band>
  )
}

export function Contact() {
  return (
    <Band id="contact" tone="band-blush" title={<>Get in <span className="hl">touch</span></>}>
      <p className="collab">Wanna collab? Any interesting projects?</p>
      <ContactIcons big />
    </Band>
  )
}
