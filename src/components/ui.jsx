// Primitif bersama: tombol dan judul section.

const base =
  'inline-flex h-12 items-center justify-center gap-2 rounded-[10px] px-5 text-[15px] font-medium transition-[background-color,border-color,transform] duration-150 ease-msi active:scale-[0.98]'

export const btnPrimary = `${base} bg-orange-ink text-white hover:bg-orange-press`

export function SectionTitle({ children, className = '', as: Tag = 'h2' }) {
  return (
    <Tag className={`text-[36px] leading-[1.08] font-semibold tracking-[-0.02em] text-ink sm:text-[48px] ${className}`}>
      {children}
    </Tag>
  )
}
