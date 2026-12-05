import { useEffect, useRef } from 'react'
import MAP from '../data/map.json'

type Pt = [number, number]
const C = MAP.cities as unknown as Record<string, Pt>
const ORIGIN = C['Brampton']
const MTL = C['Montreal']
const CROSS = ['Detroit', 'Port Huron', 'Buffalo', 'Lacolle'] as const
const MTL_DESTS = ['Syracuse', 'Hartford', 'Newark', 'Harrisburg']

// label placement offsets (dx, dy, anchor)
const LBL: Record<string, [number, number, 'start' | 'end' | 'middle']> = {
  Brampton: [10, -10, 'start'],
  Columbus: [-9, 4, 'end'],
  Pittsburgh: [8, 13, 'start'],
  Harrisburg: [9, -3, 'start'],
  Newark: [9, 4, 'start'],
  Hartford: [9, 4, 'start'],
  Syracuse: [9, -4, 'start'],
  Hagerstown: [-2, 16, 'middle'],
  Chicago: [-9, 4, 'end'],
  Milwaukee: [-9, 5, 'end'],
  Minneapolis: [-9, 4, 'end'],
  'Grand Rapids': [-7, -12, 'end'],
  Indianapolis: [-9, 4, 'end'],
  Louisville: [9, 6, 'start'],
  'St. Louis': [-9, 4, 'end'],
  'Oklahoma City': [-9, 4, 'end'],
  Dallas: [9, 5, 'start'],
  Nashville: [-9, 4, 'end'],
  Atlanta: [9, 5, 'start'],
}
const MINOR = new Set(['Hagerstown', 'Grand Rapids', 'Harrisburg', 'Hartford', 'Syracuse', 'Indianapolis', 'Louisville'])

function arc(a: Pt, b: Pt) {
  const [x1, y1] = a
  const [x2, y2] = b
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy)
  const k = Math.min(0.28, 40 / len + 0.12)
  // bulge to the "north" side of the chord
  let nx = -dy / len
  let ny = dx / len
  if (ny > 0) {
    nx = -nx
    ny = -ny
  }
  const cx = mx + nx * len * k
  const cy = my + ny * len * k
  return `M${x1} ${y1} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`
}

export const DESTS = Object.keys(C).filter((k) => !['Brampton', 'Montreal', ...CROSS].includes(k as never))

export function LaneMap() {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const paths = Array.from(svg.querySelectorAll<SVGPathElement>('.lm-arc'))
    const dots = Array.from(svg.querySelectorAll<SVGCircleElement>('.lm-run'))
    const lens = paths.map((p) => p.getTotalLength())
    const speeds = paths.map((_, i) => 0.055 + ((i * 37) % 11) / 260)
    const phase = paths.map((_, i) => (i * 0.137) % 1)
    let raf = 0
    let visible = false
    let t0 = performance.now()
    const tick = (now: number) => {
      const t = (now - t0) / 1000
      for (let i = 0; i < paths.length; i++) {
        const u = (phase[i] + t * speeds[i]) % 1
        const p = paths[i].getPointAtLength(u * lens[i])
        const d = dots[i]
        d.setAttribute('cx', p.x.toFixed(1))
        d.setAttribute('cy', p.y.toFixed(1))
        d.style.opacity = String(Math.min(1, Math.sin(u * Math.PI) * 2.2))
      }
      raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !visible) {
          visible = true
          svg.classList.add('is-live')
          t0 = performance.now()
          raf = requestAnimationFrame(tick)
        } else if (!e.isIntersecting && visible) {
          visible = false
          cancelAnimationFrame(raf)
        }
      },
      { threshold: 0.15 },
    )
    io.observe(svg)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <svg
      ref={ref}
      className="lanemap"
      viewBox="10 25 780 655"
      role="img"
      aria-label="Map of KSB Trucking lanes from across Canada, including Brampton, Ontario and Montreal, Quebec, into the United States, crossing at Detroit, Port Huron, Buffalo and Lacolle-Champlain"
    >
      <path d={MAP.land} className="lm-land" />
      <path d={MAP.served} className="lm-served" />
      <path d={MAP.ontario} className="lm-ont" />
      <g className="lm-arcs">
        {DESTS.map((k, i) => (
          <path key={k} d={arc(ORIGIN, C[k])} className="lm-arc" style={{ ['--i' as string]: i }} pathLength={1} />
        ))}
        {MTL_DESTS.map((k, i) => (
          <path
            key={'m' + k}
            d={arc(MTL, C[k])}
            className="lm-arc"
            style={{ ['--i' as string]: DESTS.length + i }}
            pathLength={1}
          />
        ))}
      </g>
      <g aria-hidden="true">
        {DESTS.map((k) => (
          <circle key={k} r="2.6" className="lm-run" cx={ORIGIN[0]} cy={ORIGIN[1]} />
        ))}
        {MTL_DESTS.map((k) => (
          <circle key={'m' + k} r="2.6" className="lm-run" cx={MTL[0]} cy={MTL[1]} />
        ))}
      </g>
      <g className="lm-cities" aria-hidden="true">
        {DESTS.map((k, i) => {
          const [x, y] = C[k]
          const [dx, dy, a] = LBL[k] || [9, 4, 'start']
          return (
            <g key={k} className={`lm-city${MINOR.has(k) ? ' is-minor' : ''}`} style={{ ['--i' as string]: i }}>
              <circle cx={x} cy={y} r="3.2" />
              <text x={x + dx} y={y + dy} textAnchor={a}>
                {k}
              </text>
            </g>
          )
        })}
        <g className="lm-origin">
          <circle cx={ORIGIN[0]} cy={ORIGIN[1]} r="14" className="lm-pulse" />
          <circle cx={ORIGIN[0]} cy={ORIGIN[1]} r="5" />
          <text x={ORIGIN[0] + 12} y={ORIGIN[1] - 12}>Brampton</text>
        </g>
        <g className="lm-origin">
          <circle cx={MTL[0]} cy={MTL[1]} r="14" className="lm-pulse" />
          <circle cx={MTL[0]} cy={MTL[1]} r="5" />
          <text x={MTL[0] - 12} y={MTL[1] - 12} textAnchor="end">
            Montreal
          </text>
        </g>
        {CROSS.map((k) => {
          const [x, y] = C[k]
          return (
            <g key={k} className="lm-cross">
              <rect x={x - 4} y={y - 4} width="8" height="8" transform={`rotate(45 ${x} ${y})`} />
            </g>
          )
        })}
      </g>
    </svg>
  )
}
