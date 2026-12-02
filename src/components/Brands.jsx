import { BRANDS } from '../data'

export default function Brands() {
  return (
    <section id="brand">
      {/* Pita oranye seperti slide "Our Brand" */}
      <div className="bg-orange-strong">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8 lg:py-16">
          <h2 className="text-[36px] leading-[1.08] font-semibold tracking-[-0.02em] text-white sm:text-[48px]">Brand Kami</h2>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {BRANDS.map((b) => (
            <li key={b.name} className="grid h-28 place-items-center rounded-2xl border border-ink/8 bg-white p-5">
              <img src={b.src} alt={b.name} className="max-h-12 w-auto max-w-full object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
