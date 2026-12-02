import { ArrowRight } from 'lucide-react'
import { btnPrimary, Em, SectionTitle } from './ui'

export default function Dealer() {
  return (
    <section id="dealer" className="bg-mist py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-end gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Momen tipografi: angka dealer dari PPT, dibuat besar */}
        <p className="text-[120px] leading-[0.85] font-semibold tracking-[-0.04em] text-orange-strong tabular-nums sm:text-[176px] lg:col-span-7 xl:text-[208px]">
          2000+
        </p>

        <div className="lg:col-span-5 lg:pb-3">
          <SectionTitle>
            Dealer <Em>Kami</Em>
          </SectionTitle>
          <p className="mt-6 max-w-md text-lg leading-[1.6] text-ink-2">
            Ribuan dealer sudah tumbuh bersama MSI. Kami siap mendampingi mitra baru untuk profit yang lebih baik.
          </p>
          <a href="#depo" className={`${btnPrimary} mt-10`}>
            Cari depo terdekat
            <ArrowRight size={18} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  )
}
