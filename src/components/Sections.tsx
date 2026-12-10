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
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      // La dernière section est courte : en bas de page, l'observateur ne l'atteint pas.
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) setActive('contact')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])
  return (
    <header className={`topbar${scrolled ? ' scrolled' : ''}`}>
      <a href="#top" className="brand" aria-label={`${profile.name}, back to top`}>
        <span className="initials" aria-hidden="true">{profile.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('')}</span>
        <span className="brand-name"><Ph>{profile.name.split(' ')[0]}</Ph></span>
      </a>
      <nav aria-label="Main navigation">
        <ul>
          {NAV.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{label}</a></li>
          ))}
        </ul>
      </nav>
      <button className="theme-toggle" onClick={toggleTheme} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'} title={light ? 'Dark mode' : 'Light mode'}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {light
            ? <path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z" />
            : <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19" /></>}
        </svg>
      </button>
    </header>
  )
}

const Spark = ({ className }: { className: string }) => (
  <svg className={`spark ${className}`} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" /></svg>
)

const Line = ({ d, size = 22, label }: { d: React.ReactNode; size?: number; label?: string }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>{d}</svg>
)

const ICONS = {
  edu: <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" /></>,
  defense: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>,
  cert: <><circle cx="12" cy="9" r="5" /><path d="M8.5 13.5L7 21l5-3 5 3-1.5-7.5" /></>,
  flag: <path d="M5 21V4M5 4h11l-2 4 2 4H5" />,
  server: <><rect x="3" y="4" width="18" height="7" rx="2" /><rect x="3" y="13" width="18" height="7" rx="2" /><path d="M7 7.5h.01M7 16.5h.01" /></>,
  screen: <><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 9h18M8 21h8" /></>,
  data: <><ellipse cx="12" cy="5.5" rx="8" ry="3" /><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>,
  tool: <path d="M14.5 6.5a4 4 0 01-5 5L4 17l3 3 5.500-5.500a4 4 0 005-5l-2.500 2.500-3-3z" />,
  work: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M3 13h18" /></>,
  shield: <><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></>,
  goal: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r=".8" /></>,
  role: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" /></>,
  duration: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  links: <><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" /></>,
}

export function ContactIcons() {
  const { contacts } = useContent()
  return (
    <ul className="contact-icons" aria-label="Contacts">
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
      <div className="wrap hero-panel">
        <div className="hero-card">
          <p className="hi">Hi, I am <Ph>{profile.name}</Ph></p>
          <h1 id="hero-title">{profile.role}</h1>
          <a className="btn" href={safeHref(profile.cv)} download>Download my CV</a>
          <ContactIcons />
          <dl className="stats">
            {stats.map(([n, label]) => <div key={label}><dd>{n}</dd><dt>{label}</dt></div>)}
          </dl>
        </div>
        <div className="portrait-wrap">
          <Spark className="s1" /><Spark className="s2" /><Spark className="s3" />
          <img className="portrait" src={safeHref(profile.photo)} alt="Portrait" width="320" height="320" />
        </div>
      </div>
    </section>
  )
}

// Titre de section : grand titre en capitales + sous-titre à gauche, action en pilule à droite.
function Band({ id, title, sub, action, children }: { id: string; title: React.ReactNode; sub: React.ReactNode; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} className="band" aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="head">
          <div>
            <h2 id={`${id}-title`}>{title}</h2>
            <p className="head-sub">{sub}</p>
          </div>
          {action}
        </div>
        {children}
      </div>
    </section>
  )
}

export function Tech({ name, label }: { name: string; label?: boolean }) {
  const url = iconUrl(name)
  return (
    <li className={`tech${url && !label ? '' : ' txt'}`} title={name}>
      {url && <img src={url} alt={label ? '' : name} width="20" height="20" loading="lazy" />}
      {(label || !url) && <span>{name}</span>}
    </li>
  )
}

const Tags = ({ items, label }: { items: string[]; label?: boolean }) => (
  <ul className="tags" aria-label="Technologies">{items.map((t) => <Tech key={t} name={t} label={label} />)}</ul>
)

type Step = { id: string; icon: React.ReactNode; title: string; date: React.ReactNode; sub: string; detail: React.ReactNode; href?: string; image?: string }

// Parcours : étapes en zigzag reliées par un chemin en pointillés ; le document s'affiche au survol ou au focus.
export function About() {
  const { education, defense, certifications } = useContent()
  const steps: Step[] = [
    ...education.map((e, i) => ({ id: `edu${i}`, icon: ICONS.edu, title: e.title, date: <Ph>{e.period}</Ph>, sub: e.place, detail: e.detail })),
    ...certifications.map((c, i) => ({
      id: `cert${i}`, icon: /pico|ctf/i.test(c.issuer + c.title) ? ICONS.flag : ICONS.cert, title: c.title, date: <Ph>{c.date}</Ph>,
      sub: c.issuer, detail: <Ph>{c.detail}</Ph>, href: safeHref(c.href), image: safeHref(c.image),
    })),
    { id: 'defense', icon: ICONS.defense, title: defense.title, date: defense.date, sub: 'Defense', detail: <Ph>{defense.detail}</Ph> },
  ]
  return (
    <Band id="about" title={<>My <span className="hl">journey</span></>} sub="Education, certificates and final-year defense."
      action={<a className="btn btn-soft" href="#experience">See experience</a>}>
      <ol className="path">
        {steps.map((s, i) => (
          <li key={s.id}>
            <span className="step-ico"><Line d={s.icon} size={30} /></span>
            {i < steps.length - 1 && (
              <svg className="wire" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d={i % 2 ? 'M0 100C60 100 40 0 100 0' : 'M0 0C60 0 40 100 100 100'} vectorEffect="non-scaling-stroke" />
              </svg>
            )}
            <h3>{s.title}</h3>
            <p className="step-meta">{s.date} · {s.sub}</p>
            <p className="step-text">{s.detail}</p>
            {s.href && <a className="step-link" href={s.href} target="_blank" rel="noreferrer">View document →</a>}
            {s.image && <img className="step-doc" src={s.image} alt={`Preview of ${s.title}`} loading="lazy" />}
          </li>
        ))}
      </ol>
    </Band>
  )
}

// Stack : une colonne par groupe, des bulles qui flottent ; les réalisations s'affichent au survol ou au focus.
export function Stack() {
  const { stack } = useContent()
  let k = 0
  return (
    <Band id="stack" title={<>My <span className="hl">stack</span></>} sub="Hover or tap a bubble to see where I used it."
      action={<a className="btn btn-soft" href="#projects">See projects</a>}>
      <div className="galaxy">
        {stack.map((g) => (
          <div key={g.group} className="cluster">
            <h3>{g.group}</h3>
            <ul>
              {g.items.map((it) => (
                <li key={it.name} className="orb" tabIndex={0} style={{ '--i': k++ } as React.CSSProperties}>
                  <span className="orb-ico">{iconUrl(it.name) ? <img src={iconUrl(it.name)} alt="" width="30" height="30" loading="lazy" /> : <b aria-hidden="true">{'{ }'}</b>}</span>
                  <span className="orb-name">{it.name}</span>
                  <span className="tip">{it.usedIn.length ? it.usedIn.join(' · ') : <Ph>[to be linked]</Ph>}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Band>
  )
}

// Carte : bulle + nom fixes en haut, contenu qui glisse vers les détails, actions en bas.
function ShowCard({ mark, open, onToggle, front, back, title, meta, action }: {
  mark: React.ReactNode; open: boolean; onToggle: () => void
  front: React.ReactNode; back: React.ReactNode; title: string; meta?: React.ReactNode; action?: React.ReactNode
}) {
  return (
    <article className="show" onKeyDown={(ev) => ev.key === 'Escape' && open && onToggle()}>
      <header>
        <span className="mark" aria-hidden="true">{mark}</span>
        <div>
          <h3>{title}</h3>
          {meta && <p className="meta">{meta}</p>}
        </div>
      </header>
      <div className={`slide${open ? ' open' : ''}`}>
        <div className="track">
          <div className="pane" inert={open}>{front}</div>
          <div className="pane" inert={!open}>{back}</div>
        </div>
      </div>
      <div className="show-foot">
        <button className="pill" aria-expanded={open} aria-label={`${open ? 'Back from' : 'Details of'} ${title}`} onClick={onToggle}>{open ? '← Back' : 'Details'}</button>
        {action}
      </div>
    </article>
  )
}

export function Experience() {
  const e = useContent().experience
  const [open, setOpen] = useState<number | null>(null)
  return (
    <Band id="experience" title={<>My <span className="hl">experience</span></>} sub={<>{e.company} · {e.type} · <Ph>{e.period}</Ph></>}
      action={<a className="btn btn-soft" href="#contact">Get in touch</a>}>
      <p className="note">{e.note}</p>
      <div className="trio">
        {e.apps.map((a, i) => (
          <ShowCard key={a.name} mark={<Line d={i % 2 ? ICONS.shield : ICONS.work} size={26} />} open={open === i} onToggle={() => setOpen(open === i ? null : i)} title={a.name}
            front={<>
              <p className="show-text">{a.intro}</p>
              {a.highlight && <p className="fact">{a.highlight}</p>}
              <Tags items={a.stack} />
            </>}
            back={<ul className="points">{a.points.map((x) => <li key={x}>{x}</li>)}</ul>}
          />
        ))}
      </div>
    </Band>
  )
}

// Bouton rond d'une carte projet : le lien de déploiement s'il existe, sinon le premier lien (GitHub).
const primaryLink = (links: { label: string; href: string }[] = []) => {
  const ok = links.filter((l) => safeHref(l.href))
  return ok.find((l) => /demo|live|deploy/i.test(l.label)) ?? ok[0]
}

export function Projects() {
  const { projects } = useContent()
  const [open, setOpen] = useState<string | null>(null)
  return (
    <Band id="projects" title={<>My <span className="hl">projects</span></>} sub="Academic projects at HEI."
      action={<a className="btn btn-soft" href="https://github.com/SalomiaZK" target="_blank" rel="noreferrer">All on GitHub</a>}>
      <div className="works">
        {projects.map((p, i) => {
          const main = primaryLink(p.links)
          const links = (p.links ?? []).filter((l) => safeHref(l.href))
          return (
            <ShowCard key={p.id} mark={String(i + 1).padStart(2, '0')} open={open === p.id} onToggle={() => setOpen(open === p.id ? null : p.id)} title={p.name} meta={<Ph>{p.kind}</Ph>}
              action={main && <a className="visit" href={safeHref(main.href)} target="_blank" rel="noreferrer">{main.label} ↗</a>}
              front={<>
                <div className="cover" aria-hidden="true">
                  {p.stack.map((t, k) => (
                    <span key={t} className={`chip${iconUrl(t) ? '' : ' txt'}`} style={{ '--i': k } as React.CSSProperties} title={t}>
                      {iconUrl(t) ? <img src={iconUrl(t)} alt="" width="30" height="30" loading="lazy" /> : t}
                    </span>
                  ))}
                </div>
                <p className="show-text">{p.summary}</p>
                <p className="sr">Technologies: {p.stack.join(', ')}</p>
              </>}
              back={
                <dl className="p-details">
                  <div><dt><Line d={ICONS.goal} size={18} label="Goal" /></dt><dd>{p.goal}</dd></div>
                  <div><dt><Line d={ICONS.role} size={18} label="My role" /></dt><dd><Ph>{p.role}</Ph></dd></div>
                  <div><dt><Line d={ICONS.duration} size={18} label="Duration" /></dt><dd>{p.duration}</dd></div>
                  {links.length > 0 && (
                    <div><dt><Line d={ICONS.links} size={18} label="Links" /></dt><dd className="p-links">{links.map((l) => <a key={l.label} href={safeHref(l.href)} target="_blank" rel="noreferrer">{l.label} ↗</a>)}</dd></div>
                  )}
                </dl>
              }
            />
          )
        })}
      </div>
    </Band>
  )
}

export function Contact() {
  const { contacts } = useContent()
  return (
    <section id="contact" className="band talk" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title">Get in <span className="hl">touch</span></h2>
        <p className="head-sub">Wanna collab? Any interesting projects?</p>
        <ul className="channels">
          {contacts.map((c, i) => {
            const url = contactIcon(c.label)
            const inner = <><span className="orb-ico">{url ? <img src={url} alt="" width="26" height="26" /> : <Line d={<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 7 9-7" /></>} size={28} />}</span><span>{c.label}</span></>
            return <li key={c.label} style={{ '--i': i } as React.CSSProperties}>{safeHref(c.href) ? <a href={safeHref(c.href)}>{inner}</a> : <span>{inner}</span>}</li>
          })}
        </ul>
      </div>
    </section>
  )
}

export function Footer() {
  const { profile, contacts } = useContent()
  const mail = contacts.find((c) => safeHref(c.href)?.startsWith('mailto:'))
  return (
    <footer>
      <div className="wrap foot">
        <a href="#top" className="logo"><Ph>{profile.name}</Ph></a>
        <div>
          {mail && <a className="foot-mail" href={safeHref(mail.href)}>{safeHref(mail.href)!.slice(7)}</a>}
          <p>© {new Date().getFullYear()} · Built with React and TypeScript</p>
        </div>
        <ul aria-label="Sections">{NAV.slice(1).map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
        <ul aria-label="Elsewhere">{contacts.filter((c) => /^https?:/.test(safeHref(c.href) ?? '')).map((c) => <li key={c.label}><a href={safeHref(c.href)}>{c.label}</a></li>)}</ul>
      </div>
    </footer>
  )
}
