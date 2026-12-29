import { useState, type FormEvent } from 'react'
import { Link } from 'wouter'
import { SectionLink, SocialPills } from '../components/Chrome'
import ProjectCard, { FeatureCard } from '../components/ProjectCard'
import { credentials, email, projects, socials, stack } from '../data/site'

function Hero() {
  const rework = projects.find((p) => p.slug === 'rework')!
  return (
    <section className="hero wrap">
      <div className="hero-text">
        <div className="eyebrow">
          <span className="live-dot" aria-hidden="true" />
          Full-stack + blockchain dev · Saint Paul, MN
        </div>
        <h1>
          I build full-stack and onchain products. Right now that's <span className="accent">ReWork.</span>
        </h1>
        <p className="lede">
          Hi, I'm Jake. ReWork is the job-search tool I built and run: it finds jobs that fit your resume, then tailors the resume to
          each one without inventing a thing. I also write Solidity and Solana, and in January I'm starting a YouTube channel where I
          build crypto and AI things on screen.
        </p>
        <div className="cta-row">
          <a className="btn btn-primary" href={rework.live!.href} target="_blank" rel="noreferrer">
            Try ReWork ↗
          </a>
          <SectionLink id="work" className="btn btn-ghost">
            More work
          </SectionLink>
          <Link href="/resume" className="btn btn-ghost">
            Resume
          </Link>
        </div>
        <SocialPills />
      </div>
      <div className="hero-art">
        <div className="hero-photo">
          <img src="/img/jake.jpg" alt="Jake John" width={720} height={720} />
        </div>
        <a className="hero-chip" href={rework.live!.href} target="_blank" rel="noreferrer">
          <span className="live-dot" aria-hidden="true" /> rework.careers is live
        </a>
      </div>
    </section>
  )
}

function Facts() {
  return (
    <section className="wrap">
      <ul className="facts">
        <li>
          <strong>Live, not a demo</strong>ReWork runs at rework.careers
        </li>
        <li>
          <strong>Source is public</strong>ReWork, DustSweep and Welp are on GitHub
        </li>
        <li>
          <strong>Metana certified</strong>Full-Stack and Solidity
        </li>
        <li>
          <strong>Anthropic Academy</strong>Claude 101 and Claude Code 101
        </li>
      </ul>
    </section>
  )
}

function Work() {
  const featured = projects.find((p) => p.featured)!
  const rest = projects.filter((p) => !p.featured)
  return (
    <section id="work" className="wrap section">
      <div className="section-head">
        <h2>Work</h2>
        <div className="kicker">WHAT I'VE SHIPPED</div>
      </div>
      <FeatureCard project={featured} />
      <div className="card-grid">
        {rest.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  )
}

const principles = [
  { h: 'Ship it live', p: 'A link beats a mockup. ReWork and DustSweep are running in production today, and I fix them in the open.' },
  { h: 'Say what it can\'t do', p: 'DustSweep says it is unaudited. ReWork says when a skill is missing instead of faking it. Honest copy is a feature.' },
  { h: 'AI as leverage, not autopilot', p: 'I build fast with Claude Code and still read every diff. Tests and a live check come before anything merges.' },
]

function Principles() {
  return (
    <section className="wrap section">
      <div className="section-head">
        <h2>How I build</h2>
      </div>
      <div className="principles">
        {principles.map((x, i) => (
          <div key={x.h} className="principle">
            <div className="num">0{i + 1}</div>
            <h3>{x.h}</h3>
            <p>{x.p}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Build() {
  const x = socials.find((s) => s.id === 'x')!
  const yt = socials.find((s) => s.id === 'youtube')!
  return (
    <section className="wrap section">
      <div className="build">
        <div>
          <div className="kicker">STARTING IN JANUARY</div>
          <div className="build-title">Crypto and AI, built on screen.</div>
          <p>
            No price calls and no hype. I take a protocol or an AI tool, build something real with it, and show what worked and what
            didn't. Weekly on YouTube, daily notes on X.
          </p>
        </div>
        <div className="cta-row">
          <a className="btn btn-primary" href={yt.href} target="_blank" rel="noreferrer">
            YouTube
          </a>
          <a className="btn btn-ghost" href={x.href} target="_blank" rel="noreferrer">
            Follow on X
          </a>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="wrap section about">
      <div className="about-text">
        <h2>About</h2>
        <p>
          I'm Jake, a full-stack and blockchain developer in Saint Paul, MN. I learned to build through Metana's full-stack and Solidity programs and
          have been shipping since.
        </p>
        <p>
          I work across the whole thing: contracts, APIs, the app people actually touch. I build fast with AI tooling like Claude
          Code and post what I learn along the way.
        </p>
        <h3>Credentials</h3>
        <ul className="creds">
          {credentials.map((c) => (
            <li key={c.title}>
              {c.url ? (
                <a className="cred-title" href={c.url} target="_blank" rel="noreferrer">
                  {c.title} ↗
                </a>
              ) : (
                <span className="cred-title">{c.title}</span>
              )}
              <span className="cred-meta">
                {c.issuer}
                {c.date ? ` · ${c.date}` : ''}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="about-stack">
        <h3>What I use</h3>
        {stack.map((g) => (
          <div key={g.group} className="stack-group">
            <div className="stack-label">{g.group}</div>
            <div className="chips">
              {g.items.map((i) => (
                <span key={i} className="chip">
                  {i}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

type SendState = { kind: 'idle' } | { kind: 'sending' } | { kind: 'ok'; msg: string } | { kind: 'error'; msg: string }

function Contact() {
  const [state, setState] = useState<SendState>({ kind: 'idle' })
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard blocked: the address is visible and selectable */
    }
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    setState({ kind: 'sending' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const body = await res.json().catch(() => ({}))
      if (!res.ok || !body.success) throw new Error(body.message || 'Could not send.')
      form.reset()
      setState({ kind: 'ok', msg: "Sent. I'll get back to you soon." })
    } catch (err) {
      setState({ kind: 'error', msg: `${(err as Error).message} You can also email ${email}.` })
    }
  }

  return (
    <section id="contact" className="wrap section contact">
      <div>
        <h2>Say hello</h2>
        <p className="lede">Hiring, building something onchain, or want to talk ReWork? Send a note.</p>
        <div className="email-row">
          <code className="email">{email}</code>
          <button type="button" className="btn btn-ghost btn-sm" onClick={copy}>
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>
      <form className="contact-form" onSubmit={submit}>
        <label htmlFor="c-name">Name</label>
        <input id="c-name" name="name" required autoComplete="name" />
        <label htmlFor="c-email">Email</label>
        <input id="c-email" name="email" type="email" required autoComplete="email" />
        <label htmlFor="c-message">Message</label>
        <textarea id="c-message" name="message" rows={5} required />
        <button type="submit" className="btn btn-primary" disabled={state.kind === 'sending'}>
          {state.kind === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        {state.kind === 'ok' || state.kind === 'error' ? (
          <p className={`form-status ${state.kind}`} role="status">
            {state.msg}
          </p>
        ) : null}
      </form>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Facts />
      <Work />
      <Principles />
      <Build />
      <About />
      <Contact />
    </>
  )
}
