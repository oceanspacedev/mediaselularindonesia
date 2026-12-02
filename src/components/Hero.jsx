import { ArrowRight } from 'lucide-react'
import NetworkMap from './NetworkMap'
import { Diamond } from './ui'
import { FACTS } from '../data'

const btn =
  'inline-flex h-12 items-center justify-center gap-2 rounded-[10px] px-5 text-[15px] font-medium transition-[background-color,border-color,transform] duration-150 ease-msi active:scale-[0.98]'

// Hero korporat: latar gelap full-bleed, peta jaringan depo sebagai visual, headline di kiri bawah.
export default function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-night text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <NetworkMap className="absolute top-[12%] -right-[2%] w-[min(960px,64vw)] max-md:top-[9%] max-md:-right-[42%] max-md:w-[165vw] max-md:opacity-40" />
        {/* Gradasi satu warna (night ke transparan) supaya teks di kiri tetap terbaca */}
        <div className="absolute inset-0 bg-gradient-to-r from-night from-30% via-night/70 via-55% to-night/0 max-md:from-night/30 max-md:from-0% max-md:via-night/40" />
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-night via-night/80 to-night/0" />
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-6 pt-32 pb-10 lg:px-8 lg:pb-12">
        <div className="max-w-[44rem]">
          <p className="hero-reveal flex items-center gap-3 text-sm text-white/70">
            <Diamond className="size-2 bg-orange" />
            PT Media Selular Indonesia
          </p>
          <h1 className="hero-reveal mt-6 text-[44px] leading-[1.02] font-semibold tracking-[-0.035em] sm:text-[64px] xl:text-[72px]">
            Distribusi smartphone dari Cirebon untuk <span className="text-orange">seluruh Indonesia</span>
          </h1>
          <p className="hero-reveal mt-6 max-w-xl text-lg leading-[1.6] text-white/70">
            Mitra distribusi bagi brand smartphone dan dealer di Jawa, Sumatra, dan Sulawesi
          </p>
          <div className="hero-reveal mt-10 flex flex-wrap gap-3">
            <a href="#dealer" className={`${btn} bg-orange text-ink hover:bg-[#f9a865]`}>
              Jadi mitra dealer
              <ArrowRight size={18} strokeWidth={1.5} />
            </a>
            <a href="#depo" className={`${btn} border border-white/25 text-white hover:border-white/50 hover:bg-white/5`}>
              Lihat jaringan depo
            </a>
          </div>
        </div>

        <dl className="hero-reveal mt-14 grid grid-cols-2 border-t border-white/12 lg:mt-16 lg:grid-cols-4">
          {FACTS.map(([value, label], i) => (
            <div
              key={label}
              className={`flex flex-col-reverse pt-6 pb-2 max-lg:pb-6 ${i % 2 ? 'max-lg:border-l max-lg:border-white/12 max-lg:pl-6' : ''} ${i > 0 ? 'lg:border-l lg:border-white/12 lg:pl-8' : ''} ${i > 1 ? 'max-lg:border-t max-lg:border-white/12' : ''}`}
            >
              <dt className="mt-2 text-sm text-white/60">{label}</dt>
              <dd className="text-[32px] leading-none font-semibold tracking-[-0.02em] tabular-nums sm:text-[40px]">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
