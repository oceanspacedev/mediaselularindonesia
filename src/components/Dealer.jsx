import { ArrowRight } from 'lucide-react'
import outlet from '../assets/photos/dealer-outlet.webp'

const btn =
  'inline-flex h-12 items-center justify-center gap-2 rounded-[10px] px-5 text-[15px] font-medium transition-[background-color,border-color,transform] duration-150 ease-msi active:scale-[0.98]'

// Penutup halaman: latar gelap, foto toko mitra melebar ke tepi kanan.
export default function Dealer() {
  return (
    <section id="dealer" className="relative isolate overflow-hidden bg-night text-white">
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-[58%]">
        <img
          src={outlet}
          alt="Toko smartphone dengan etalase kaca berisi ponsel di sore hari"
          width="1448"
          height="1086"
          loading="lazy"
          className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
        />
        {/* Gradasi satu warna ke latar supaya foto menyatu dengan sisi teks */}
        <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-night via-night/20 to-night/0 lg:block" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-36">
        <div className="max-w-md lg:max-w-[30rem]">
          <h2 className="text-[36px] leading-[1.08] font-semibold tracking-[-0.02em] text-balance sm:text-[48px]">
            Jadi mitra dealer MSI
          </h2>
          <p className="mt-6 text-lg leading-[1.6] text-pretty text-white/70">
            Produk dan pendampingan langsung dari depo terdekat.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#depo" className={`${btn} bg-orange text-ink hover:bg-[#f9a865]`}>
              Cari depo terdekat
              <ArrowRight size={18} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
