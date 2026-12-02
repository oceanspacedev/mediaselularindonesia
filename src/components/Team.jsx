import { LEADERS, MANAGERS } from '../data'
import { Em, SectionTitle } from './ui'

const initials = (name) =>
  name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')

// Avatar inisial di dalam diamond membulat, bentuk khas PPT.
function Avatar({ name, size = 'lg' }) {
  const big = size === 'lg'
  return (
    <span className={`relative grid shrink-0 place-items-center ${big ? 'size-16' : 'size-11'}`}>
      <span
        aria-hidden
        className={`absolute rotate-45 ${big ? 'inset-2 rounded-[12px] bg-orange' : 'inset-1.5 rounded-[8px] bg-mist'}`}
      />
      <span className={`relative font-semibold text-ink ${big ? 'text-base' : 'text-[13px]'}`}>{initials(name)}</span>
    </span>
  )
}

export default function Team() {
  return (
    <section id="tim" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle>
          Tim <Em>Kami</Em>
        </SectionTitle>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LEADERS.map((p) => (
            <li key={p.name} className="flex items-center gap-4 rounded-2xl border border-ink/8 p-5">
              <Avatar name={p.name} />
              <div>
                <p className="text-lg font-semibold text-ink">{p.name}</p>
                <p className="mt-0.5 text-sm text-ink-2">{p.role}</p>
              </div>
            </li>
          ))}
        </ul>

        <ul className="mt-12 grid grid-cols-1 gap-x-8 border-t border-ink/8 sm:grid-cols-2 lg:grid-cols-4">
          {MANAGERS.map((p) => (
            <li key={p.name} className="flex items-center gap-3 border-b border-ink/8 py-4">
              <Avatar name={p.name} size="sm" />
              <p className="text-[15px] text-ink">
                {p.name}
                <span className="ml-2 text-sm text-ink-3">{p.role}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
