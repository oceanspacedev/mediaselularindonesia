import { useMemo, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import land from '../assets/geo/land.json'
import { CITIES, DEPOTS } from '../data'

// Peta jaringan depo sebagai latar hero gelap.
// Proyeksi sederhana: 20 unit per derajat, bujur 96–127 BT, lintang 5 LU – 9 LS.
const project = ({ lon, lat }) => [(lon - 96) * 20, (5 - lat) * 20]

function arc([x1, y1], [x2, y2]) {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  let nx = -dy / len
  let ny = dx / len
  if (ny > 0) {
    nx = -nx
    ny = -ny
  }
  const bend = Math.min(len * 0.2, 60)
  const cx = (x1 + x2) / 2 + nx * bend
  const cy = (y1 + y2) / 2 + ny * bend
  return `M${x1.toFixed(1)},${y1.toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`
}

const LABEL = {
  t: { dx: 0, dy: -8, anchor: 'middle' },
  r: { dx: 8, dy: 3, anchor: 'start' },
  l: { dx: -8, dy: 3, anchor: 'end' },
  bl: { dx: -3, dy: 15, anchor: 'end' },
  hub: { dx: 2, dy: 28, anchor: 'middle' },
}

const LONS = [100, 105, 110, 115, 120, 125]
const NIGHT = '#171a22'

export default function NetworkMap({ className = '' }) {
  const root = useRef(null)

  const points = useMemo(() => {
    const hub = project(CITIES.find((c) => c.hub))
    return CITIES.map((c) => {
      const p = project(c)
      const count = DEPOTS.filter((d) => d.city === c.city).length
      return { ...c, p, count, dist: Math.hypot(p[0] - hub[0], p[1] - hub[1]), path: c.hub ? null : arc(hub, p) }
    }).sort((a, b) => a.dist - b.dist)
  }, [])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const routes = gsap.utils.toArray('.route', root.current)
        routes.forEach((r) => {
          const l = r.getTotalLength()
          gsap.set(r, { strokeDasharray: l, strokeDashoffset: l })
        })
        gsap
          .timeline({ delay: 0.5, defaults: { ease: 'msi' } })
          .from('.hub', { opacity: 0, scale: 0.6, transformOrigin: '50% 50%', duration: 0.4 })
          .to(routes, { strokeDashoffset: 0, duration: 1.1, stagger: 0.04 }, '-=0.1')
          .from('.depot', { opacity: 0, scale: 0.4, transformOrigin: '50% 50%', duration: 0.3, stagger: 0.04 }, '<0.3')
          .from('.map-label', { opacity: 0, duration: 0.5, stagger: 0.02 }, '-=0.3')
      })
    },
    { scope: root },
  )

  return (
    <svg ref={root} viewBox="-16 -8 652 300" className={className} aria-hidden="true">
      {/* Daratan (Natural Earth). Path dalam derajat, x = bujur, y = -lintang; diselaraskan ke proyeksi di atas. */}
      <g transform="translate(-1920 100) scale(20)">
        <path d={land.near} fill="#fff" fillOpacity="0.025" />
        <path d={land.indonesia} fill="#fff" fillOpacity="0.07" stroke="#fff" strokeOpacity="0.14" strokeWidth="0.03" />
      </g>

      {/* Graticule: bujur dan khatulistiwa */}
      <g fill="none" stroke="#fff" strokeOpacity="0.06" strokeWidth="0.6">
        {LONS.map((lon) => (
          <line key={lon} x1={(lon - 96) * 20} x2={(lon - 96) * 20} y1="-8" y2="292" />
        ))}
        <line x1="-16" x2="636" y1="200" y2="200" />
      </g>
      <line x1="-16" x2="636" y1="100" y2="100" stroke="#fff" strokeOpacity="0.14" strokeWidth="0.6" strokeDasharray="1.5 3" />
      <g className="max-md:hidden" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#fff" fillOpacity="0.32">
        {LONS.map((lon) => (
          <text key={lon} x={(lon - 96) * 20 + 3} y="286">
            {lon}° BT
          </text>
        ))}
        <text x="632" y="96" textAnchor="end">
          Khatulistiwa
        </text>
      </g>

      {/* Rute dari hub Cirebon */}
      <g fill="none" strokeLinecap="round">
        {points
          .filter((c) => c.path)
          .map((c) => (
            <path key={c.city} className="route" d={c.path} stroke="#f79646" strokeOpacity="0.6" strokeWidth="0.8" />
          ))}
      </g>

      {/* Titik depo: diamond membulat */}
      {points.map((c) => {
        const [x, y] = c.p
        const l = c.label && LABEL[c.label]
        return (
          <g key={c.city} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
            {c.hub ? (
              <g className="hub">
                <rect x="-5.5" y="-5.5" width="11" height="11" rx="2.5" transform="rotate(45)" fill="#fff" stroke={NIGHT} strokeWidth="1.5" />
                <rect x="-1.8" y="-1.8" width="3.6" height="3.6" rx="0.8" transform="rotate(45)" fill="#e46c0a" />
              </g>
            ) : (
              <g className="depot">
                <rect x="-3.6" y="-3.6" width="7.2" height="7.2" rx="1.6" transform="rotate(45)" fill="#f79646" stroke={NIGHT} strokeWidth="1.2" />
              </g>
            )}
            {l && (
              <text
                className="map-label max-md:hidden"
                x={l.dx}
                y={l.dy}
                textAnchor={l.anchor}
                fontFamily={c.hub ? 'Plus Jakarta Sans Variable, sans-serif' : 'JetBrains Mono, monospace'}
                fontSize={c.hub ? 9 : 7.5}
                fontWeight={c.hub ? 600 : 400}
                fill="#fff"
                fillOpacity={c.hub ? 0.95 : 0.55}
              >
                {c.short ?? c.city}
                {c.count > 1 && <tspan fill="#f79646"> ×{c.count}</tspan>}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}
