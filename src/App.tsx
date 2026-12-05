import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Img } from './components/Img'
import { LaneMap } from './components/LaneMap'
import { SITE, SERVICES, REGIONS, PRINCIPLES, ROAD, AGGREGATE, MATERIALS } from './data/site'
import { initMotion } from './lib/motion'

const NAV = [
  ['Services', '#services'],
  ['Aggregate', '#aggregate'],
  ['Lanes', '#lanes'],
  ['How we work', '#approach'],
  ['Carrier info', '#carrier'],
  ['Contact', '#contact'],
] as const

const BASE = import.meta.env.BASE_URL

/** Real KSB Trucking Inc logo (vectorised from the client's artwork). tone: auto = white over the hero, colour once the header is solid. */
export function Logo({ tone = 'dark', className = '' }: { tone?: 'dark' | 'light' | 'auto'; className?: string }) {
  if (tone === 'auto')
    return (
      <span className={`logo logo--auto ${className}`}>
        <img className="logo__c" src={`${BASE}ksb-logo.svg`} alt="KSB Trucking Inc." width="825" height="345" />
        <img className="logo__w" src={`${BASE}ksb-logo-white.svg`} alt="" aria-hidden="true" width="825" height="345" />
      </span>
    )
  return (
    <span className={`logo ${className}`}>
      <img
        src={`${BASE}${tone === 'light' ? 'ksb-logo-white.svg' : 'ksb-logo.svg'}`}
        alt="KSB Trucking Inc."
        width="825"
        height="345"
        loading="lazy"
      />
    </span>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
  }, [open])
  return (
    <header className="hdr" data-hdr>
      <div className="hdr__in wrap">
        <a href="#top" className="hdr__brand" onClick={() => setOpen(false)}>
          <Logo tone="auto" className="logo--hdr" />
        </a>
        <nav className="hdr__nav" aria-label="Primary">
          {NAV.map(([l, h]) => (
            <a key={h} href={h}>
              {l}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn btn--sm hdr__cta">
          Request a quote
        </a>
        <button
          className="hdr__burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mnav"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
      <div id="mnav" className={`mnav${open ? ' is-open' : ''}`} hidden={!open}>
        <nav aria-label="Mobile">
          {NAV.map(([l, h], i) => (
            <a key={h} href={h} onClick={() => setOpen(false)} style={{ ['--i' as string]: i }}>
              <span className="mnav__n">0{i + 1}</span>
              {l}
            </a>
          ))}
        </nav>
        <div className="mnav__foot">
          <a href={`tel:${SITE.people[0].tel}`}>Dispatch {SITE.people[0].phone}</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-h">
      <div className="hero__media" data-hero-media>
        <Img slot="hero" priority sizes="100vw" alt="" imgClass="hero__img" />
      </div>
      <div className="hero__shade" aria-hidden="true" />
      <div className="hero__sweep" aria-hidden="true" />
      <div className="hero__body wrap">
        <p className="eyebrow eyebrow--light in-rise" style={{ ['--d' as string]: '.1s' }}>
          <span>
            Brampton, Ontario
            <span className="dotsep" aria-hidden="true" />
            <span className="e2">Dry van and reefer, Canada – U.S.</span>
          </span>
        </p>
        <h1 id="hero-h" className="hero__h">
          <span className="line">
            <span className="in-rise" style={{ ['--d' as string]: '.18s' }}>
              Cross-border freight,
            </span>
          </span>
          <span className="line">
            <span className="in-rise muted" style={{ ['--d' as string]: '.3s' }}>
              handled properly.
            </span>
          </span>
        </h1>
        <p className="hero__lede in-rise" style={{ ['--d' as string]: '.46s' }}>
          53-foot dry van and reefer loads, full and partial, from all over Canada into the United States. One
          dispatch desk in Brampton, straight answers, and paperwork that is ready before the truck reaches the
          bridge.
        </p>
        <div className="hero__cta in-rise" style={{ ['--d' as string]: '.58s' }}>
          <a href="#contact" className="btn btn--accent">
            Request a quote <Arrow />
          </a>
          <a href="#carrier" className="btn btn--ghost-light">
            Carrier information
          </a>
        </div>
      </div>
      <div className="hero__meta wrap in-fade" style={{ ['--d' as string]: '.9s' }}>
        <dl className="hero__ids">
          <div>
            <dt>MC</dt>
            <dd className="num">{SITE.mc}</dd>
          </div>
          <div>
            <dt>USDOT</dt>
            <dd className="num">{SITE.dot}</dd>
          </div>
          <div className="hide-sm">
            <dt>Equipment</dt>
            <dd>53′ dry vans and reefers</dd>
          </div>
        </dl>
        <div className="hero__route" aria-hidden="true">
          <span>Brampton</span>
          <span className="hero__track">
            <i />
          </span>
          <span>Border</span>
          <span className="hero__track">
            <i />
          </span>
          <span>Destination</span>
        </div>
      </div>
    </section>
  )
}

function Statement() {
  return (
    <section className="statement" aria-label="About KSB Trucking">
      <div className="wrap statement__grid">
        <p className="eyebrow">About</p>
        <p className="statement__t" data-brighten>
          KSB Trucking is a Brampton carrier running dry van and reefer freight from all over Canada into the United States. Brokers
          and shippers deal with the same small team from rate confirmation to proof of delivery, and they hear from
          us before they have to ask.
        </p>
      </div>
      <dl className="wrap stats">
        {[
          ['53', '′', 'Foot dry vans and reefers'],
          ['20', '+', 'U.S. states served'],
          ['4', '', 'Border crossings, Detroit to Montreal'],
          ['1', '', 'Dispatch desk and one number to call'],
        ].map(([n, u, l]) => (
          <div key={l} className="stats__c">
            <dt className="stats__n num">
              <span data-count={n}>{n}</span>
              {u}
            </dt>
            <dd className="stats__l">{l}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Services() {
  return (
    <section className="services" id="services" aria-labelledby="svc-h">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow" data-rv>
            Services
          </p>
          <h2 id="svc-h" className="h2" data-lines>
            <span className="line">
              <span>Dry van and reefer.</span>
            </span>
            <span className="line">
              <span className="muted">Run with care.</span>
            </span>
          </h2>
        </div>
        <div className="svc">
          <ol className="svc__list">
            {SERVICES.map((s, i) => (
              <li key={s.n} className="svc__item" data-svc={i}>
                <span className="svc__n num">{s.n}</span>
                <div>
                  <h3 className="svc__t">{s.t}</h3>
                  <p className="svc__d">{s.d}</p>
                  {s.href && (
                    <a className="link svc__go" href={s.href}>
                      {s.cta} <Arrow />
                    </a>
                  )}
                </div>
                <div className="svc__mimg">
                  <Img slot={s.img} sizes="(max-width: 900px) 92vw, 1px" />
                </div>
              </li>
            ))}
          </ol>
          <div className="svc__stage" aria-hidden="true">
            <div className="svc__frame">
              {SERVICES.map((s, i) => (
                <div key={s.n} className={`svc__img${i === 0 ? ' is-on' : ''}`} data-svc-img={i}>
                  <Img slot={s.stage ?? s.img} sizes="(max-width: 900px) 1px, 46vw" />
                </div>
              ))}
              <span className="svc__cap">
                <span data-svc-cap>{SERVICES[0].t}</span>
                <span className="num" data-svc-num>
                  01 / {String(SERVICES.length).padStart(2, '0')}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="spec wrap" data-rv>
        {[
          ['Equipment', '53′ dry vans and reefers'],
          ['Load types', 'Full truckload, partial, multi-stop'],
          ['Border crossings', 'Detroit, Port Huron, Buffalo and Lacolle'],
          ['Customs', 'eManifest filed by dispatch, PAPS coordinated'],
        ].map(([k, v]) => (
          <div key={k} className="spec__c">
            <p className="spec__k">{k}</p>
            <p className="spec__v">{v}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Aggregate() {
  const quote = `mailto:${SITE.email}?subject=${encodeURIComponent('Aggregate quote')}&body=${encodeURIComponent(
    'Material:\nPickup (pit, quarry or site):\nDelivery site:\nTrailer: live bottom / end dump\nDate and number of loads:\n',
  )}`
  return (
    <section className="agg" id="aggregate" aria-labelledby="agg-h">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow" data-rv>
            Aggregate hauling
          </p>
          <h2 id="agg-h" className="h2" data-lines>
            <span className="line">
              <span>Live bottom and end dump.</span>
            </span>
            <span className="line">
              <span className="muted">Material, moved cleanly.</span>
            </span>
          </h2>
        </div>
        <p className="agg__lede" data-rv>
          Gravel, sand, stone, asphalt millings and soil, hauled for contractors, job sites and pits and quarries
          across Ontario. The same dispatch desk and the same straight answers as our dry van freight.
        </p>
        <div className="agg__media">
          <figure className="agg__fig agg__fig--a" data-rv>
            <div className="agg__img">
              <Img slot="real-livebottom-action" sizes="(max-width: 900px) 92vw, 44vw" alt="KSB Trucking Peterbilt pulling a live bottom trailer on a job-site road" />
            </div>
            <figcaption>
              <span>Our fleet</span>
              <span>Live bottom</span>
            </figcaption>
          </figure>
          <figure className="agg__fig agg__fig--b" data-rv>
            <div className="agg__img">
              <Img slot="real-enddump" sizes="(max-width: 900px) 92vw, 28vw" alt="KSB Trucking Mack tractor unloading an end dump trailer at an aggregate yard" />
            </div>
            <figcaption>
              <span>Our fleet</span>
              <span>End dump</span>
            </figcaption>
          </figure>
          <figure className="agg__fig agg__fig--c" data-rv>
            <div className="agg__img">
              <Img slot="real-sidedump" sizes="(max-width: 900px) 92vw, 28vw" alt="KSB Trucking Peterbilt tractor with a live bottom trailer, parked" />
            </div>
            <figcaption>
              <span>Our fleet</span>
              <span>Live bottom</span>
            </figcaption>
          </figure>
        </div>
        <div className="agg__grid">
          {AGGREGATE.map((a, i) => (
            <article key={a.t} className="agg__card" data-rv>
              <span className="num agg__n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{a.t}</h3>
              <p>{a.d}</p>
            </article>
          ))}
        </div>
        <div className="agg__foot" data-rv>
          <ul className="agg__chips" aria-label="Materials we haul">
            {MATERIALS.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <div className="agg__cta">
            <a className="btn btn--accent" href={quote}>
              Request an aggregate quote <Arrow />
            </a>
            <a className="link" href={`tel:${SITE.people[0].tel}`}>
              Dispatch {SITE.people[0].phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Road() {
  return (
    <section className="road" aria-labelledby="road-h" data-road>
      <div className="road__pin">
        <div className="wrap road__head">
          <h2 id="road-h" className="h2 h2--light" data-lines>
            <span className="line">
              <span>On the road,</span>
            </span>
            <span className="line">
              <span className="muted">in every season.</span>
            </span>
          </h2>
          <p className="road__note">Scroll to follow the route</p>
        </div>
        <div className="road__track" data-road-track>
          {ROAD.map((r, i) => (
            <figure key={r.img} className="road__card">
              <div className="road__img">
                <Img slot={r.img} sizes="(max-width: 700px) 84vw, 44vw" alt={r.img.startsWith('real-') ? `KSB Trucking: ${r.t}` : ''} />
              </div>
              <figcaption>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <strong>{r.t}</strong>
                <span>{r.d}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="wrap road__bar" aria-hidden="true">
          <span className="road__prog">
            <i data-road-prog />
          </span>
        </div>
      </div>
    </section>
  )
}

function Lanes() {
  return (
    <section className="lanes" id="lanes" aria-labelledby="lanes-h">
      <div className="wrap lanes__grid">
        <div className="lanes__copy">
          <p className="eyebrow eyebrow--light" data-rv>
            Lanes
          </p>
          <h2 id="lanes-h" className="h2 h2--light" data-lines>
            <span className="line">
              <span>All over Canada</span>
            </span>
            <span className="line">
              <span className="muted">into the USA.</span>
            </span>
          </h2>
          <p className="lanes__lede" data-rv>
            We pick up all over Canada, from Ontario to Montreal and beyond, and deliver into more than 20 U.S.
            states, from the Midwest and the Northeast to the South, from Atlanta and Florida to Texas. Freight crosses at Detroit, Port
            Huron, Buffalo or Lacolle, and we plan return loads back into Canada.
          </p>
          <div className="lanes__regions" data-rv>
            {REGIONS.map((g) => (
              <div key={g.r}>
                <p className="lanes__r">{g.r}</p>
                <ul>
                  {g.s.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="lanes__fine" data-rv>
            Highlighted states are regular U.S. lanes, not a limit. Ask about yours.
          </p>
        </div>
        <div className="lanes__map" data-rv>
          <LaneMap />
          <ul className="lanes__legend" aria-hidden="true">
            <li>
              <i className="lg-o" /> Canada
            </li>
            <li>
              <i className="lg-s" /> Regular U.S. lanes
            </li>
            <li>
              <i className="lg-x" /> Border crossing
            </li>
          </ul>
          <div className="lanes__bridges">
            <div>
              <p className="lanes__bk">Detroit, Michigan</p>
              <p>Gordie Howe and Ambassador bridges</p>
            </div>
            <div>
              <p className="lanes__bk">Port Huron, Michigan</p>
              <p>Blue Water Bridge</p>
            </div>
            <div>
              <p className="lanes__bk">Buffalo, New York</p>
              <p>Peace Bridge, Fort Erie – Buffalo</p>
            </div>
            <div>
              <p className="lanes__bk">Montreal corridor</p>
              <p>Lacolle – Champlain, Quebec – New York</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Approach() {
  return (
    <section className="approach" id="approach" aria-labelledby="ap-h">
      <div className="approach__media" data-reveal-wide>
        <Img slot="wide" sizes="100vw" alt="KSB Trucking white International LT, unit 101, hauling a 53-foot dry van down a forest-lined Ontario highway in autumn" imgClass="approach__img" />
      </div>
      <div className="wrap approach__grid">
        <div className="sec-head sec-head--stack">
          <p className="eyebrow" data-rv>
            How we work
          </p>
          <h2 id="ap-h" className="h2" data-lines>
            <span className="line">
              <span>Small team.</span>
            </span>
            <span className="line">
              <span className="muted">Direct line.</span>
            </span>
          </h2>
        </div>
        <ol className="principles">
          {PRINCIPLES.map((p, i) => (
            <li key={p.t} data-rv>
              <span className="num principles__n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Carrier() {
  const rows: [string, ReactNode][] = [
    ['Legal name', SITE.name],
    ['Equipment', '53′ dry vans and reefers'],
    ['Certificate of insurance', 'Available on request'],
    ['Carrier setup packet', 'Available on request, with tax forms'],
  ]
  return (
    <section className="carrier" id="carrier" aria-labelledby="car-h">
      <div className="wrap carrier__grid">
        <div className="carrier__intro">
          <p className="eyebrow" data-rv>
            Carrier information
          </p>
          <h2 id="car-h" className="h2" data-lines>
            <span className="line">
              <span>Ready to set up.</span>
            </span>
          </h2>
          <p className="carrier__lede" data-rv>
            Brokers and shippers can request our setup packet and certificate of insurance by email. We reply with
            everything needed to get KSB on your carrier list.
          </p>
          <div className="carrier__btns" data-rv>
            <a
              className="btn"
              href={`mailto:${SITE.email}?subject=${encodeURIComponent('Carrier setup packet request - KSB Trucking Inc')}`}
            >
              Request setup packet <Arrow />
            </a>
            <a className="link" href={SITE.safer} target="_blank" rel="noopener noreferrer">
              FMCSA SAFER record <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="card" data-rv>
          <div className="card__top">
            <Logo className="logo--card" />
            <span className="card__tag">Carrier profile</span>
          </div>
          <div className="card__ids">
            <div>
              <p className="card__k">MC</p>
              <p className="card__big num">{SITE.mc}</p>
            </div>
            <div>
              <p className="card__k">USDOT</p>
              <p className="card__big num">{SITE.dot}</p>
            </div>
          </div>
          <dl className="card__rows">
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

function QuoteForm() {
  const [sent, setSent] = useState<string | null>(null)
  const [err, setErr] = useState<Record<string, boolean>>({})
  const formRef = useRef<HTMLFormElement>(null)
  const validate = (f: HTMLFormElement) => {
    const d = new FormData(f)
    const e: Record<string, boolean> = {}
    if (!String(d.get('name') || '').trim()) e.name = true
    const em = String(d.get('email') || '').trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) e.email = true
    if (!String(d.get('from') || '').trim()) e.from = true
    if (!String(d.get('to') || '').trim()) e.to = true
    return e
  }
  const onSubmit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const f = ev.currentTarget
    const e = validate(f)
    setErr(e)
    if (Object.keys(e).length) {
      const first = f.querySelector<HTMLInputElement>(`[name="${Object.keys(e)[0]}"]`)
      first?.focus()
      return
    }
    const d = new FormData(f)
    const g = (k: string) => String(d.get(k) || '').trim()
    const subject = `Quote request: ${g('from')} to ${g('to')}`
    const body = [
      `Name: ${g('name')}`,
      `Company: ${g('company')}`,
      `Email: ${g('email')}`,
      `Phone: ${g('phone')}`,
      '',
      `Pickup: ${g('from')}`,
      `Delivery: ${g('to')}`,
      `Ready date: ${g('date')}`,
      `Load type: ${g('type')}`,
      `Weight / pallets: ${g('weight')}`,
      '',
      g('notes'),
    ].join('\n')
    const href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(href)
    window.location.href = href
  }
  const onInput = () => {
    if (Object.keys(err).length && formRef.current) setErr(validate(formRef.current))
  }
  const F = ({ n, l, type = 'text', req = false, ac, span }: { n: string; l: string; type?: string; req?: boolean; ac?: string; span?: boolean }) => (
    <label className={`fld${err[n] ? ' is-err' : ''}${span ? ' fld--span' : ''}`}>
      <span className="fld__l">
        {l}
        {req && <em aria-hidden="true"> *</em>}
      </span>
      <input name={n} type={type} required={req} autoComplete={ac} aria-invalid={err[n] || undefined} />
      {err[n] && <span className="fld__e">Please fill this in.</span>}
    </label>
  )
  return (
    <form ref={formRef} className="qf" action="#contact" noValidate onSubmit={onSubmit} onInput={onInput}>
      <div className="qf__grid">
        {F({ n: 'name', l: 'Name', req: true, ac: 'name' })}
        {F({ n: 'company', l: 'Company', ac: 'organization' })}
        {F({ n: 'email', l: 'Email', type: 'email', req: true, ac: 'email' })}
        {F({ n: 'phone', l: 'Phone', type: 'tel', ac: 'tel' })}
        {F({ n: 'from', l: 'Pickup city', req: true })}
        {F({ n: 'to', l: 'Delivery city', req: true })}
        {F({ n: 'date', l: 'Ready date', type: 'date' })}
        <label className="fld">
          <span className="fld__l">Load type</span>
          <select name="type" defaultValue="Full truckload">
            <option>Full truckload</option>
            <option>Partial</option>
            <option>Multi-stop</option>
          </select>
        </label>
        {F({ n: 'weight', l: 'Weight or pallet count', span: true })}
        <label className="fld fld--span">
          <span className="fld__l">Notes</span>
          <textarea name="notes" rows={3} />
        </label>
      </div>
      <div className="qf__foot">
        <button type="submit" className="btn btn--accent">
          Send quote request <Arrow />
        </button>
        <p className="qf__fine">Opens your email app addressed to {SITE.email}. Nothing is sent from this page.</p>
      </div>
      {sent && (
        <p className="qf__done" role="status">
          If your email app did not open, write to{' '}
          <a href={sent}>
            <strong>{SITE.email}</strong>
          </a>{' '}
          or call dispatch at <a href={`tel:${SITE.people[0].tel}`}>{SITE.people[0].phone}</a>.
        </p>
      )}
    </form>
  )
}

function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="ct-h">
      <div className="contact__bg" aria-hidden="true">
        <Img slot="night" sizes="100vw" />
      </div>
      <div className="wrap contact__grid">
        <div className="contact__copy">
          <p className="eyebrow eyebrow--light" data-rv>
            Contact
          </p>
          <h2 id="ct-h" className="h2 h2--light" data-lines>
            <span className="line">
              <span>Tell us about</span>
            </span>
            <span className="line">
              <span className="muted">the load.</span>
            </span>
          </h2>
          <p className="contact__lede" data-rv>
            Send the lane, the date and what is on the pallets. Dispatch comes back with a rate and an honest answer
            on timing.
          </p>
          <ul className="people" data-rv>
            {SITE.people.map((p) => (
              <li key={p.tel}>
                <p className="people__n">{p.name}</p>
                <p className="people__r">{p.role}</p>
                <a className="people__p num" href={`tel:${p.tel}`}>
                  {p.phone}
                </a>
              </li>
            ))}
            <li>
              <p className="people__n">Email</p>
              <p className="people__r">Quotes, setup and paperwork</p>
              <a className="people__p" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>
        <div className="contact__form" data-rv>
          <QuoteForm />
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr__top">
        <Logo tone="light" className="logo--ftr" />
        <p className="ftr__big" aria-hidden="true">
          Canada <span className="muted">⇄</span> United States
        </p>
      </div>
      <div className="wrap ftr__grid">
        <div>
          <p className="ftr__k">Based in</p>
          <p>
            {SITE.city}, Ontario
          </p>
        </div>
        <div>
          <p className="ftr__k">Carrier</p>
          <p className="num">
            MC-{SITE.mc}
            <br />
            USDOT {SITE.dot}
          </p>
        </div>
        <div>
          <p className="ftr__k">Contact</p>
          <p>
            <a href={`tel:${SITE.people[0].tel}`}>{SITE.people[0].phone}</a>
            <br />
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </div>
        <div>
          <p className="ftr__k">Explore</p>
          <p className="ftr__nav">
            {NAV.map(([l, h]) => (
              <a key={h} href={h}>
                {l}
              </a>
            ))}
          </p>
        </div>
      </div>
      <div className="wrap ftr__base">
        <p>© 2026 {SITE.name}. All rights reserved.</p>
        <p>Fleet photos are KSB&rsquo;s own trucks. Other photography is illustrative.</p>
      </div>
    </footer>
  )
}

function Arrow() {
  return (
    <svg className="arr" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export default function App() {
  useEffect(() => initMotion(), [])
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Statement />
        <Services />
        <Aggregate />
        <Road />
        <Lanes />
        <Approach />
        <Carrier />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
