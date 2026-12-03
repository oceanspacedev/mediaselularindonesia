import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight, X } from 'lucide-react'
import land from '../assets/geo/land.json'
import { CITIES, DEPOTS, REGIONS } from '../data'
import { SectionTitle } from './ui'

const mapsUrl = (address) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

// Bingkai peta per wilayah: pusat (bujur, lintang) dan tinggi dalam derajat. Rasio kotak 8:5.
const ASPECT = 1.6
const FRAMES = {
  Jawa: { lon: 110.0, lat: -7.3, h: 6.4 },
  Sumatra: { lon: 101.0, lat: -0.5, h: 13.6 },
  Sulawesi: { lon: 121.6, lat: -2.0, h: 10.8 },
}
// View dalam satuan SVG: x = bujur, y = -lintang.
const frameOf = (region) => {
  const f = FRAMES[region]
  const w = f.h * ASPECT
  return { x: f.lon - w / 2, y: -(f.lat + f.h / 2), w, h: f.h }
}

const CITY_REGION = Object.fromEntries(DEPOTS.map((d) => [d.city, d.region]))
const POINTS = CITIES.map((c) => ({
  ...c,
  name: c.short ?? c.city,
  region: CITY_REGION[c.city],
  count: DEPOTS.filter((d) => d.city === c.city).length,
}))

const LONS = Array.from({ length: 23 }, (_, i) => 90 + i * 2)
const LATS = Array.from({ length: 11 }, (_, i) => -12 + i * 2)

// Kartu detail depo di satu kota: nama, alamat lengkap, tautan Google Maps.
function DepotDetail({ city, onClose, className = '' }) {
  const items = DEPOTS.filter((d) => d.city === city)
  return (
    <div
      role="dialog"
      aria-label={`Depo ${city}`}
      onClick={(e) => e.stopPropagation()}
      className={`rounded-[14px] bg-white p-5 shadow-[0_12px_32px_-8px_rgba(23,26,34,0.25)] ring-1 ring-ink/8 ${className}`}
    >
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm text-ink-3">{items.length > 1 ? `${items.length} depo` : 'Depo'}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup"
          className="-mt-1.5 -mr-1.5 grid size-8 place-items-center rounded-full text-ink-3 transition-colors duration-150 hover:bg-mist hover:text-ink"
        >
          <X size={16} strokeWidth={1.5} />
        </button>
      </div>
      <ul className="divide-y divide-ink/8">
        {items.length > 1
          ? // Beberapa depo di satu kota: baris ringkas, tiap baris langsung ke Google Maps.
            items.map((d) => (
              <li key={d.title}>
                <a
                  href={mapsUrl(d.address)}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-3 py-2.5"
                >
                  <span className="min-w-0">
                    <span className="block text-[15px] font-semibold text-ink">{d.title}</span>
                    <span className="block text-sm text-ink-2">{d.area}</span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.5}
                    className="shrink-0 text-ink-3 transition-colors duration-150 group-hover:text-orange-ink"
                  />
                </a>
              </li>
            ))
          : items.map((d) => (
          <li key={d.title} className="py-3 first:pt-1 last:pb-0">
            <p className="flex items-center gap-2 text-base font-semibold text-ink">
              {d.title}
              {d.hub && <span className="text-xs font-medium text-orange-ink">Kantor pusat</span>}
            </p>
            <p className="mt-1 text-sm leading-[1.55] text-ink-2">{d.address}</p>
            <a
              href={mapsUrl(d.address)}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-orange-ink transition-colors duration-150 hover:text-orange-press"
            >
              Buka di Google Maps
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

function RegionMap({ region, view, active, setActive, selected, onPick }) {
  const { x, y, w, h } = view
  const pos = (p) => ({ left: ((p.lon - x) / w) * 100, top: ((-p.lat - y) / h) * 100 })
  const sel = selected && POINTS.find((p) => p.city === selected)
  const sp = sel && pos(sel)
  return (
    <div className="relative aspect-[8/5] overflow-hidden rounded-[20px] bg-mist" onClick={() => onPick(null)}>
      <svg viewBox={`${x} ${y} ${w} ${h}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden="true">
        <g stroke="#2a2e3a" strokeOpacity="0.06" vectorEffect="non-scaling-stroke">
          {LONS.map((l) => (
            <line key={l} x1={l} x2={l} y1="-10" y2="14" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
          {LATS.map((l) => (
            <line key={l} x1="86" x2="136" y1={-l} y2={-l} strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
        </g>
        <path d={land.near} fill="#fafafa" stroke="#2a2e3a" strokeOpacity="0.08" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <path d={land.indonesia} fill="#fff" stroke="#2a2e3a" strokeOpacity="0.16" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>

      {POINTS.map((p) => {
        const { left, top } = pos(p)
        if (left < -5 || left > 105 || top < -5 || top > 105) return null
        const inRegion = p.region === region
        const on = active === p.city || selected === p.city
        return (
          <span key={p.city} className="absolute" style={{ left: `${left}%`, top: `${top}%` }}>
            {/* Area klik lebih besar dari titiknya */}
            <button
              type="button"
              aria-label={`Lihat detail depo ${p.name}`}
              aria-expanded={selected === p.city}
              onClick={(e) => {
                e.stopPropagation()
                onPick(selected === p.city ? null : p.city, p.region)
              }}
              onMouseEnter={() => inRegion && setActive(p.city)}
              onMouseLeave={() => setActive(null)}
              className="absolute z-10 size-9 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full"
            />
            {p.hub ? (
              <>
                {/* Kantor pusat: diamond oranye tua lebih besar, titik putih di tengah, lingkaran pudar di sekeliling */}
                <span aria-hidden className="absolute block size-11 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange/25" />
                <span
                  aria-hidden
                  className="absolute grid size-5 -translate-x-1/2 -translate-y-1/2 rotate-45 place-items-center rounded-[4px] bg-orange-strong ring-2 ring-white"
                >
                  <span className="size-1.5 rounded-[1px] bg-white" />
                </span>
              </>
            ) : (
              <span
                aria-hidden
                className={`absolute block -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[3px] ring-2 ring-white transition-[background-color,width,height] duration-150 ${
                  !inRegion ? 'size-2 bg-ink/25' : on ? 'size-4 bg-orange-ink' : 'size-3 bg-orange'
                }`}
              />
            )}
            {inRegion && (
              <span
                aria-hidden
                className={`pointer-events-none absolute top-0 -translate-y-1/2 rounded bg-white/85 px-1 text-xs whitespace-nowrap transition-colors duration-150 max-sm:hidden ${
                  left > 75 ? 'right-3' : 'left-3'
                } ${p.hub ? 'ml-1.5 font-medium text-orange-ink' : on ? 'font-medium text-ink' : 'text-ink-2'}`}
              >
                {p.name}
                {p.count > 1 && <span className="text-orange-ink"> ×{p.count}</span>}
                {p.hub && <span> · kantor pusat</span>}
              </span>
            )}
          </span>
        )
      })}

      {/* Popover detail menempel di titik (tablet/desktop); di mobile kartu muncul di bawah peta */}
      {sel && (
        <div
          className="absolute z-20 max-sm:hidden"
          style={{ left: `${sp.left}%`, top: `${sp.top}%` }}
        >
          <DepotDetail
            city={sel.city}
            onClose={() => onPick(null)}
            className={`absolute w-[19rem] ${sp.left > 55 ? 'right-5' : 'left-5'} ${
              sp.top < 35 ? '-top-6' : sp.top > 65 ? '-bottom-6' : 'top-0 -translate-y-1/2'
            }`}
          />
        </div>
      )}
    </div>
  )
}

export default function Depots() {
  const [region, setRegion] = useState('Jawa')
  const [active, setActive] = useState(null)
  const [selected, setSelected] = useState(null)
  const [view, setView] = useState(() => frameOf('Jawa'))

  // Klik titik: buka detail; titik di wilayah lain sekalian pindah wilayah.
  const pick = (city, cityRegion) => {
    setSelected(city)
    if (city && cityRegion && cityRegion !== region) setRegion(cityRegion)
  }

  useEffect(() => {
    if (!selected) return
    const onKey = (e) => e.key === 'Escape' && setSelected(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected])
  const viewRef = useRef({ ...frameOf('Jawa') })
  const root = useRef(null)
  const first = useRef(true)

  const list = DEPOTS.filter((d) => d.region === region)

  // Ganti wilayah: peta bergeser dan zoom ke pulau terpilih, daftar muncul bertahap.
  useGSAP(
    () => {
      if (first.current) {
        first.current = false
        return
      }
      const target = frameOf(region)
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        Object.assign(viewRef.current, target)
        setView(target)
        return
      }
      gsap.to(viewRef.current, {
        ...target,
        duration: 0.9,
        ease: 'msi',
        overwrite: true,
        onUpdate: () => setView({ ...viewRef.current }),
      })
      gsap.from('.depot-row', { opacity: 0, y: 6, duration: 0.3, stagger: 0.03, ease: 'msi' })
    },
    { dependencies: [region], scope: root },
  )

  return (
    <section id="depo" ref={root} className="py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Kiri: judul dan pilihan wilayah */}
        <div className="min-w-0 lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionTitle>Gudang cabang</SectionTitle>

            <div role="tablist" aria-label="Wilayah" className="mt-10 flex flex-wrap gap-x-5 gap-y-2 lg:flex-col lg:flex-nowrap lg:gap-0 lg:border-b lg:border-ink/8">
              {REGIONS.map((r) => {
                const on = region === r
                const count = DEPOTS.filter((d) => d.region === r).length
                return (
                  <button
                    key={r}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => {
                      setRegion(r)
                      setActive(null)
                      setSelected(null)
                    }}
                    className={`group flex items-baseline gap-2 text-left transition-colors duration-150 lg:justify-between lg:border-t lg:border-ink/8 lg:py-5 ${
                      on ? 'text-ink' : 'text-ink/35 hover:text-ink/60'
                    }`}
                  >
                    <span className="text-[22px] font-semibold tracking-[-0.02em] sm:text-2xl lg:text-[32px]">{r}</span>
                    <span className="text-sm tabular-nums">{count} depo</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Kanan: peta wilayah dan daftar depo */}
        <div className="min-w-0 lg:col-span-8">
          <RegionMap region={region} view={view} active={active} setActive={setActive} selected={selected} onPick={pick} />
          <p className="mt-3 text-sm text-ink-3">Klik titik untuk detail depo</p>
          {selected && <DepotDetail city={selected} onClose={() => setSelected(null)} className="mt-4 sm:hidden" />}

          <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
            {list.map((d) => (
              <li key={d.title} className="depot-row">
                <a
                  href={mapsUrl(d.address)}
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={() => setActive(d.city)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(d.city)}
                  onBlur={() => setActive(null)}
                  aria-label={`Depo ${d.title}, buka di Google Maps`}
                  className="group flex items-center justify-between gap-4 border-b border-ink/8 py-4"
                >
                  <span className="min-w-0">
                    <span className="flex items-center gap-2 text-base font-semibold text-ink">
                      {d.title}
                      {d.hub && <span className="text-xs font-medium text-orange-ink">Kantor pusat</span>}
                    </span>
                    <span className="mt-0.5 block text-sm text-ink-2">{d.area}</span>
                  </span>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-ink/12 text-ink-3 transition-[background-color,border-color,color] duration-150 group-hover:border-orange-ink group-hover:bg-orange-ink group-hover:text-white">
                    <ArrowUpRight size={16} strokeWidth={1.5} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
