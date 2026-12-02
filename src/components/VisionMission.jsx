import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { MISSION, VISION } from '../data'
import { Diamond } from './ui'

// Kata yang diberi warna oranye setelah tersorot.
const KEY = new Set(['terpercaya'])

export default function VisionMission() {
  const root = useRef(null)

  // Momen tipografi: kalimat visi menebal kata demi kata mengikuti scroll.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.vw', {
          color: '#d3d5da',
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: '.vision', start: 'top 80%', end: 'bottom 50%', scrub: 0.4 },
        })
      })
    },
    { scope: root },
  )

  return (
    <section id="visi-misi" ref={root} className="bg-mist py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="flex items-center gap-3 text-[15px] font-medium text-orange-ink">
          <Diamond className="size-2 bg-orange" />
          Visi
        </p>
        <p className="vision mt-6 max-w-5xl text-[32px] leading-[1.2] font-semibold tracking-[-0.02em] sm:text-[44px] lg:text-[52px]">
          {VISION.split(' ').map((w, i) => (
            <span key={i} className={`vw ${KEY.has(w) ? 'text-orange-strong' : 'text-ink'}`}>
              {w}{' '}
            </span>
          ))}
        </p>

        <p className="mt-20 flex items-center gap-3 text-[15px] font-medium text-orange-ink lg:mt-28">
          <Diamond className="size-2 bg-orange" />
          Misi
        </p>
        <ol className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-ink/8 bg-ink/8 sm:grid-cols-2 lg:grid-cols-5">
          {MISSION.map((m, i) => (
            <li key={m.title} className="bg-white p-6 lg:min-h-56">
              <span className="font-mono text-sm text-orange-ink tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-6 text-xl font-semibold text-ink lg:mt-12">{m.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-2">{m.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
