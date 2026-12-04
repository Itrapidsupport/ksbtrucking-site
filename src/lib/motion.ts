import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

const HDR = () => (document.querySelector('[data-hdr]') as HTMLElement | null)?.offsetHeight ?? 72

export function initMotion() {
  const root = document.documentElement
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  root.classList.add('js')

  // header state
  const hdr = document.querySelector<HTMLElement>('[data-hdr]')
  const onScroll = () => hdr?.classList.toggle('is-solid', window.scrollY > 24)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  let lenis: Lenis | null = null
  if (!reduce && fine) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: false })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((t) => lenis?.raf(t * 1000))
    gsap.ticker.lagSmoothing(0)
  }

  // in-page anchors with header offset
  const onClick = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null
    if (!a) return
    const id = a.getAttribute('href')!
    if (id === '#') return
    const el = id === '#top' ? document.body : document.querySelector(id)
    if (!el) return
    e.preventDefault()
    document.documentElement.classList.remove('menu-open')
    const y = id === '#top' ? 0 : (el as HTMLElement).getBoundingClientRect().top + window.scrollY - (id === '#main' ? 0 : HDR() - 1)
    if (lenis) lenis.scrollTo(y, { duration: 1.3 })
    else window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' })
    if (id === '#main' || id === '#contact') {
      const f = (el as HTMLElement).querySelector<HTMLElement>('h1,h2')
      f?.setAttribute('tabindex', '-1')
      setTimeout(() => f?.focus({ preventScroll: true }), 900)
    }
  }
  document.addEventListener('click', onClick)

  // services: active image follows the list (both modes)
  const items = gsap.utils.toArray<HTMLElement>('[data-svc]')
  const imgs = gsap.utils.toArray<HTMLElement>('[data-svc-img]')
  const cap = document.querySelector('[data-svc-cap]')
  const num = document.querySelector('[data-svc-num]')
  const titles = items.map((i) => i.querySelector('.svc__t')?.textContent || '')
  const setSvc = (n: number) => {
    imgs.forEach((im, i) => im.classList.toggle('is-on', i === n))
    items.forEach((it, i) => it.classList.toggle('is-on', i === n))
    if (cap) cap.textContent = titles[n]
    if (num) num.textContent = `0${n + 1} / 0${items.length}`
  }
  setSvc(0)
  items.forEach((it, i) => {
    ScrollTrigger.create({
      trigger: it,
      start: 'top 58%',
      end: 'bottom 58%',
      onToggle: (s) => s.isActive && setSvc(i),
    })
    it.addEventListener('pointerenter', (e) => {
      if ((e as PointerEvent).pointerType === 'mouse') setSvc(i)
    })
  })

  if (reduce) {
    root.classList.add('rm')
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('click', onClick)
    }
  }

  const mm = gsap.matchMedia()
  const ctx = gsap.context(() => {
    // hero parallax
    const hm = document.querySelector('[data-hero-media]')
    if (hm) {
      gsap.to(hm, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.hero__body', {
        y: -60,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 20%', scrub: true },
      })
    }

    // headings: straight mask rise
    gsap.utils.toArray<HTMLElement>('[data-lines]').forEach((h) => {
      const spans = h.querySelectorAll('.line > span')
      gsap.from(spans, {
        yPercent: 108,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.09,
        scrollTrigger: { trigger: h, start: 'top 86%', once: true },
      })
    })

    // generic fade-up
    gsap.set('[data-rv]', { opacity: 0 })
    ScrollTrigger.batch('[data-rv]', {
      start: 'top 90%',
      once: true,
      batchMax: 6,
      onEnter: (els) =>
        gsap.fromTo(
          els,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: { amount: 0.3 }, overwrite: true },
        ),
    })
    // items already scrolled past (deep links) show at once
    gsap.utils.toArray<HTMLElement>('[data-rv]').forEach((el) => {
      if (el.getBoundingClientRect().bottom < 0) gsap.set(el, { opacity: 1 })
    })

    // statement: words brighten while scrolling
    const st = document.querySelector<HTMLElement>('[data-brighten]')
    if (st && !st.dataset.split) {
      st.dataset.split = '1'
      const words = (st.textContent || '').trim().split(/\s+/)
      st.innerHTML = words.map((w) => `<span class="w">${w}</span>`).join(' ')
      gsap.to(st.querySelectorAll('.w'), {
        color: '#0d1015',
        stagger: 0.08,
        ease: 'none',
        scrollTrigger: { trigger: st, start: 'top 78%', end: 'bottom 45%', scrub: 0.6 },
      })
    }

    // stats: count up once
    gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
      const to = Number(el.dataset.count)
      const o = { v: 0 }
      gsap.to(o, {
        v: to,
        duration: to > 9 ? 1.6 : 1,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        onUpdate: () => (el.textContent = String(Math.round(o.v))),
      })
    })
    gsap.from('.stats__c', {
      opacity: 0,
      y: 24,
      duration: 1,
      ease: 'power3.out',
      stagger: 0.08,
      scrollTrigger: { trigger: '.stats', start: 'top 88%', once: true },
    })

    // wide image reveal
    gsap.utils.toArray<HTMLElement>('[data-reveal-wide]').forEach((el) => {
      gsap.fromTo(
        el,
        { clipPath: 'inset(9% 7% 9% 7% round 18px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 15%', scrub: true },
        },
      )
      const im = el.querySelector('img')
      if (im)
        gsap.fromTo(
          im,
          { scale: 1.18 },
          { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
        )
    })

    // contact background drift
    gsap.fromTo(
      '.contact__bg img',
      { yPercent: -8, scale: 1.12 },
      {
        yPercent: 8,
        scale: 1.12,
        ease: 'none',
        scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'bottom top', scrub: true },
      },
    )

    // spec cells count in
    gsap.from('.spec__c', {
      opacity: 0,
      y: 18,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.08,
      scrollTrigger: { trigger: '.spec', start: 'top 90%', once: true },
    })

    // lanes: arcs draw once
    const arcs = gsap.utils.toArray<SVGPathElement>('.lm-arc')
    if (arcs.length) {
      gsap.set(arcs, { strokeDasharray: 1, strokeDashoffset: 1 })
      gsap.to(arcs, {
        strokeDashoffset: 0,
        duration: 1.6,
        ease: 'power2.inOut',
        stagger: 0.06,
        scrollTrigger: { trigger: '.lanemap', start: 'top 75%', once: true },
      })
      gsap.from('.lm-city', {
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        delay: 0.9,
        scrollTrigger: { trigger: '.lanemap', start: 'top 75%', once: true },
      })
    }
  })

  // road: pinned horizontal scroll on wide screens
  mm.add('(min-width: 900px)', () => {
    const track = document.querySelector<HTMLElement>('[data-road-track]')
    const sec = document.querySelector<HTMLElement>('[data-road]')
    const prog = document.querySelector<HTMLElement>('[data-road-prog]')
    if (!track || !sec) return
    const dist = () => Math.max(0, track.scrollWidth - window.innerWidth + 64)
    const tw = gsap.to(track, {
      x: () => -dist(),
      ease: 'none',
      scrollTrigger: {
        trigger: sec,
        start: () => `top ${HDR()}px`,
        end: () => `+=${dist()}`,
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
        onUpdate: (s) => prog && (prog.style.transform = `scaleX(${s.progress})`),
      },
    })
    track.querySelectorAll<HTMLElement>('.road__img img').forEach((im) => {
      gsap.fromTo(
        im,
        { xPercent: -6 },
        {
          xPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: sec, start: () => `top ${HDR()}px`, end: () => `+=${dist()}`, scrub: true },
        },
      )
    })
    return () => tw.scrollTrigger?.kill()
  })

  const refresh = () => ScrollTrigger.refresh()
  window.addEventListener('load', refresh)
  document.fonts?.ready.then(refresh)

  return () => {
    ctx.revert()
    mm.revert()
    lenis?.destroy()
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('load', refresh)
    document.removeEventListener('click', onClick)
  }
}
