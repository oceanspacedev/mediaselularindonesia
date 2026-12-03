import { BRANDS } from '../data'

// Strip logo monokrom dalam grid bergaris tipis; warna asli muncul saat hover.
export default function Brands() {
  return (
    <section id="brand" className="bg-mist py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="max-w-xl text-[28px] leading-[1.2] font-semibold tracking-[-0.02em] text-ink sm:text-[36px]">
          Brand smartphone yang kami distribusikan
        </h2>

        <ul className="mt-12 grid grid-cols-2 border-t border-l border-ink/10 sm:grid-cols-3 lg:grid-cols-6">
          {BRANDS.map((b) => (
            <li key={b.name} className="group grid h-28 place-items-center border-r border-b border-ink/10 px-6 lg:h-32">
              <img
                src={b.src}
                alt={b.name}
                className="max-h-8 w-auto max-w-full object-contain opacity-55 grayscale transition-[filter,opacity] duration-200 group-hover:opacity-100 group-hover:grayscale-0 lg:max-h-9"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
