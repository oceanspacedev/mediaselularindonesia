import logo from '../assets/msis-logo.png'
import { Em, SectionTitle } from './ui'

export default function About() {
  return (
    <section id="tentang" className="py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-7">
          <SectionTitle>
            Tentang <Em>Perusahaan</Em>
          </SectionTitle>
          <p className="mt-8 max-w-xl text-xl leading-[1.6] text-ink">
            Kami hadir untuk memudahkan distribusi smartphone ke semua kota dan provinsi di Indonesia.
          </p>
          <p className="mt-4 max-w-xl text-[17px] leading-[1.7] text-ink-2">
            Bekerja sama dengan berbagai brand, kami terus memperluas area distribusi agar outlet dan dealer makin mudah
            mendapatkan produk.
          </p>
        </div>

        <dl className="rounded-[20px] bg-mist p-8 sm:p-10 lg:col-span-5">
          <img src={logo} alt="Logo PT Media Selular Indonesia" width="64" height="64" className="size-16" />
          <div className="mt-10 flex flex-col-reverse border-t border-ink/10 pt-6">
            <dt className="mt-1 text-[15px] text-ink-2">Jl. Petratean, Pekalipan</dt>
            <dd className="text-[28px] leading-tight font-semibold tracking-[-0.02em] text-ink">Cirebon, Jawa Barat</dd>
          </div>
          <div className="mt-6 flex flex-col-reverse border-t border-ink/10 pt-6">
            <dt className="mt-1 text-[15px] text-ink-2">Tanggal berdiri</dt>
            <dd className="text-[28px] leading-tight font-semibold tracking-[-0.02em] text-ink tabular-nums">28 Maret 2013</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
