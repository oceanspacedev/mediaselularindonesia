import { ArrowUp, ArrowUpRight } from 'lucide-react'
import land from '../assets/geo/land.json'
import { CITIES, DEPOTS, NAV, REGIONS } from '../data'
import { Wordmark } from './Header'

const HQ = DEPOTS.find((d) => d.hub)
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(HQ.address)}`

const label = 'text-sm text-white/50'
const link = 'text-[15px] text-white/75 transition-colors duration-150 hover:text-white'

// Footer gaya compro besar: blok kantor pusat dengan peta jaringan (pola Sinar Mas / GoTo),
// lalu baris identitas + tautan (pola Pertamina / Erajaya), lalu baris legal.
export default function Footer() {
  return (
    <footer className="overflow-hidden bg-night text-white">
      <div className="mx-auto max-w-7xl border-t border-white/10 px-6 lg:px-8">
        {/* Kantor pusat + peta */}
        <div className="grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-24">
          <div className="lg:col-span-5">
            <p className={label}>Kantor pusat</p>
            <p className="mt-4 text-[28px] leading-[1.15] font-semibold tracking-[-0.02em] sm:text-[40px]">
              Jl. Petratean No. 11
              <br />
              Cirebon
            </p>
            <p className="mt-3 text-[15px] text-white/60">Pekalipan, Kota Cirebon, Jawa Barat 45117</p>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-[10px] border border-white/25 px-5 text-[15px] font-medium transition-[background-color,border-color] duration-150 hover:border-white/50 hover:bg-white/5"
            >
              Buka di Google Maps
              <ArrowUpRight size={18} strokeWidth={1.5} />
            </a>
          </div>

          <div className="lg:col-span-7">
            <svg viewBox="94.5 -7 47 19" className="w-full" aria-hidden="true">
              <path
                d={land.indonesia}
                fill="#ffffff"
                fillOpacity="0.06"
                stroke="#ffffff"
                strokeOpacity="0.12"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
              {CITIES.map((c) =>
                c.hub ? (
                  <g key={c.city}>
                    <circle cx={c.lon} cy={-c.lat} r="0.9" fill="#f79646" fillOpacity="0.2" />
                    <rect
                      x={c.lon - 0.28}
                      y={-c.lat - 0.28}
                      width="0.56"
                      height="0.56"
                      rx="0.08"
                      fill="#e46c0a"
                      transform={`rotate(45 ${c.lon} ${-c.lat})`}
                    />
                  </g>
                ) : (
                  <rect
                    key={c.city}
                    x={c.lon - 0.16}
                    y={-c.lat - 0.16}
                    width="0.32"
                    height="0.32"
                    rx="0.05"
                    fill="#f79646"
                    transform={`rotate(45 ${c.lon} ${-c.lat})`}
                  />
                ),
              )}
            </svg>
          </div>
        </div>

        {/* Identitas + tautan */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-white/10 py-12 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-6">
            <Wordmark light />
            <p className="mt-4 text-[15px] text-white/60">Distributor smartphone sejak 2013</p>
          </div>
          <nav aria-label="Wilayah depo" className="lg:col-span-3">
            <h2 className={label}>Depo</h2>
            <ul className="mt-4 space-y-3">
              {REGIONS.map((r) => (
                <li key={r}>
                  <a href="#depo" className={link}>
                    {r} <span className="text-white/40 tabular-nums">{DEPOTS.filter((d) => d.region === r).length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Footer" className="lg:col-span-3">
            <h2 className={label}>Menu</h2>
            <ul className="mt-4 grid auto-cols-max grid-flow-col grid-rows-3 gap-x-10 gap-y-3 max-sm:grid-flow-row max-sm:grid-rows-none">
              {NAV.map(([text, href]) => (
                <li key={href}>
                  <a href={href} className={link}>
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Legal */}
        <div className="flex items-center justify-between gap-6 border-t border-white/10 py-6">
          <p className="text-sm text-white/50">© 2026 PT Media Selular Indonesia</p>
          <a
            href="#top"
            className="group flex items-center gap-3 text-sm text-white/70 transition-colors duration-150 hover:text-white"
          >
            <span className="max-sm:sr-only">Kembali ke atas</span>
            <span className="grid size-10 place-items-center rounded-full border border-white/20 transition-[background-color,border-color,color] duration-150 group-hover:border-white group-hover:bg-white group-hover:text-night">
              <ArrowUp size={16} strokeWidth={1.5} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
