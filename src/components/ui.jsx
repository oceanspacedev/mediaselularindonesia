// Primitif bersama: tombol, judul section dua warna (pola judul PPT), diamond brand.

const base =
  'inline-flex h-12 items-center justify-center gap-2 rounded-[10px] px-5 text-[15px] font-medium transition-[background-color,border-color,transform] duration-150 ease-msi active:scale-[0.98]'

export const btnPrimary = `${base} bg-orange-ink text-white hover:bg-orange-press`
export const btnSecondary = `${base} border border-ink/12 bg-white text-ink hover:border-ink/20 hover:bg-mist`

export function SectionTitle({ children, className = '', as: Tag = 'h2' }) {
  return (
    <Tag className={`text-[36px] leading-[1.08] font-semibold tracking-[-0.02em] text-ink sm:text-[48px] ${className}`}>
      {children}
    </Tag>
  )
}

// Kata kunci oranye, seperti "About the Company" di PPT.
export function Em({ children }) {
  return <span className="text-orange-strong">{children}</span>
}

// Diamond membulat: bentuk khas PPT, dipakai sebagai penanda.
export function Diamond({ className = 'size-1.5 bg-orange' }) {
  return <span aria-hidden className={`inline-block shrink-0 rotate-45 rounded-[1.5px] ${className}`} />
}
