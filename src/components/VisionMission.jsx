import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { MISSION, VISION } from '../data'

export default function VisionMission() {
  const root = useRef(null)

  // Momen tipografi: kalimat visi menebal kata demi kata mengikuti scroll.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.vw', {
          color: '#cfd1d6',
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
        <p className="text-sm font-medium text-ink-2">Visi</p>
        <p className="vision mt-6 max-w-5xl text-[32px] leading-[1.2] font-semibold tracking-[-0.02em] text-ink sm:text-[44px] lg:text-[52px]">
          {VISION.split(' ').map((w, i) => (
            <span key={i} className="vw">
              {w}{' '}
            </span>
          ))}
        </p>

        <div className="mt-20 grid gap-8 lg:mt-28 lg:grid-cols-12 lg:gap-16">
          <h2 className="text-sm font-medium text-ink-2 lg:col-span-3">Misi</h2>
          <ol className="border-b border-ink/12 lg:col-span-9">
            {MISSION.map((m) => (
              <li key={m.title} className="grid gap-2 border-t border-ink/12 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <h3 className="text-xl font-semibold text-ink">{m.title}</h3>
                <p className="text-[17px] leading-[1.6] text-ink-2">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
