import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { DEPOTS, REGIONS } from '../data'
import { Em, SectionTitle } from './ui'

const FILTERS = ['Semua', ...REGIONS]

const mapsUrl = (address) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

// Penanda depo: diamond oranye dengan pin, versi web dari ikon lokasi di PPT.
function DiamondPin() {
  return (
    <span className="relative grid size-10 shrink-0 place-items-center">
      <span aria-hidden className="absolute inset-1.5 rotate-45 rounded-[7px] bg-orange-strong" />
      <MapPin size={16} strokeWidth={1.5} className="relative text-white" />
    </span>
  )
}

export default function Depots() {
  const [filter, setFilter] = useState('Semua')
  const grid = useRef(null)
  const first = useRef(true)
  const list = filter === 'Semua' ? DEPOTS : DEPOTS.filter((d) => d.region === filter)

  useGSAP(
    () => {
      if (first.current) {
        first.current = false
        return
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.from(grid.current.children, { opacity: 0, y: 6, duration: 0.3, stagger: 0.02, ease: 'msi' })
    },
    { dependencies: [filter], scope: grid },
  )

  return (
    <section id="depo" className="bg-mist py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle>
            Gudang <Em>Cabang</Em>
          </SectionTitle>

          <div role="group" aria-label="Filter wilayah" className="flex w-full gap-1 rounded-[10px] bg-white p-1 sm:w-auto sm:self-start lg:self-auto">
            {FILTERS.map((f) => {
              const count = f === 'Semua' ? DEPOTS.length : DEPOTS.filter((d) => d.region === f).length
              const on = filter === f
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(f)}
                  className={`flex h-10 flex-1 items-center justify-center gap-1.5 rounded-[6px] px-2 text-sm transition-colors duration-150 sm:h-9 sm:flex-none sm:px-3 ${
                    on ? 'bg-ink text-white' : 'text-ink-2 hover:bg-mist hover:text-ink'
                  }`}
                >
                  {f}
                  <span className={`font-mono text-xs tabular-nums ${on ? 'text-white/70' : 'text-ink-3'}`}>{count}</span>
                </button>
              )
            })}
          </div>
        </div>

        <ul ref={grid} className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((d) => (
            <li key={d.title}>
              <a
                href={mapsUrl(d.address)}
                target="_blank"
                rel="noreferrer"
                aria-label={`Depo ${d.title}, buka di peta`}
                className="group flex h-full items-center gap-4 rounded-2xl border border-ink/8 bg-white p-4 transition-[transform,border-color,box-shadow] duration-150 ease-msi hover:-translate-y-0.5 hover:border-ink/16 hover:shadow-[0_8px_24px_rgba(42,46,58,0.06)]"
              >
                <DiamondPin />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2 text-base font-semibold text-ink">
                    {d.title}
                    {d.hub && <span className="font-mono text-xs font-normal text-orange-ink">pusat</span>}
                  </span>
                  <span className="mt-0.5 block text-sm leading-5 text-ink-2">{d.area}</span>
                </span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.5}
                  className="shrink-0 text-ink-3 transition-colors duration-150 group-hover:text-orange-ink"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
