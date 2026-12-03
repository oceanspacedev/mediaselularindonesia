import warehouse from '../assets/photos/warehouse.webp'
import { WORK } from '../data'

export default function About() {
  return (
    <section id="tentang" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-sm font-medium text-ink-2">Tentang MSI</p>
        <h2 className="mt-6 max-w-4xl text-[32px] leading-[1.2] font-semibold tracking-[-0.02em] text-ink sm:text-[44px]">
          Produk yang tepat, sampai ke outlet di kota mana pun.
        </h2>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-6 lg:mt-20 lg:px-8">
        <img
          src={warehouse}
          alt="Rak gudang berisi karton produk di atas palet"
          width="1448"
          height="1086"
          loading="lazy"
          className="aspect-[16/9] w-full rounded-[20px] object-cover lg:aspect-[21/9]"
        />
      </div>

      <dl className="mx-auto mt-12 grid max-w-7xl gap-x-10 gap-y-8 px-6 sm:grid-cols-3 lg:mt-16 lg:px-8">
        {WORK.map(([title, text]) => (
          <div key={title} className="border-t border-ink/12 pt-5">
            <dt className="text-lg font-semibold text-ink">{title}</dt>
            <dd className="mt-2 max-w-xs text-[15px] leading-[1.6] text-ink-2">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
