import { LEADERS, TEAM_GROUPS } from '../data'
import { Diamond } from './ui'

// Roster korporat di latar gelap: pimpinan sebagai baris tipografi besar,
// manajer dikelompokkan per fungsi. Sengaja tanpa kartu supaya beda dari section Depo.
export default function Team() {
  return (
    <section id="tim" className="bg-night py-24 text-white lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <h2 className="text-[36px] leading-[1.08] font-semibold tracking-[-0.02em] sm:text-[48px]">
              Tim <span className="text-orange">Kami</span>
            </h2>
            <p className="mt-6 max-w-xs text-[17px] leading-[1.6] text-white/60">
              Orang-orang yang menjalankan distribusi MSI setiap hari
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          <p className="flex items-center gap-3 text-sm text-white/55">
            <Diamond className="size-2 bg-orange" />
            Pimpinan
          </p>
          <ul className="mt-4">
            {LEADERS.map((p) => (
              <li
                key={p.name}
                className="flex flex-col gap-1 border-t border-white/10 py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span className="text-[28px] leading-tight font-semibold tracking-[-0.02em] sm:text-[36px]">{p.name}</span>
                <span className="font-mono text-sm text-white/55">{p.role}</span>
              </li>
            ))}
          </ul>

          <p className="mt-16 flex items-center gap-3 text-sm text-white/55">
            <Diamond className="size-2 bg-orange" />
            Manajer
          </p>
          <div className="mt-4 grid gap-x-8 gap-y-10 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_GROUPS.map((g) => (
              <div key={g.title}>
                <h3 className="text-sm font-medium text-orange">{g.title}</h3>
                <ul className="mt-4 space-y-3">
                  {g.people.map((p) => (
                    <li key={p.name}>
                      <span className="block text-base text-white">{p.name}</span>
                      <span className="block text-[13px] text-white/50">{p.role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
