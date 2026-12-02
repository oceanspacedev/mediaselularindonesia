import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../assets/msis-logo.png'
import { NAV } from '../data'

export function Wordmark({ light = false }) {
  return (
    <a href="#top" className="flex items-center gap-3 rounded-lg">
      <img src={logo} alt="" width="36" height="36" className="size-9" />
      <span className="flex flex-col leading-none">
        <span className={`text-lg font-semibold tracking-[-0.01em] transition-colors duration-200 ${light ? 'text-white' : 'text-ink'}`}>
          MSI
        </span>
        <span className={`mt-1 hidden text-xs transition-colors duration-200 sm:block ${light ? 'text-white/60' : 'text-ink-3'}`}>
          Media Selular Indonesia
        </span>
      </span>
    </a>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  // Transparan selama di atas hero gelap, putih setelah melewatinya.
  useEffect(() => {
    const update = () => {
      const hero = document.getElementById('top')
      setSolid(window.scrollY > (hero ? hero.offsetHeight - 64 : 0))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const light = !solid && !open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color] duration-200 ${
        light ? 'border-white/10 bg-transparent' : 'border-ink/8 bg-white'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Wordmark light={light} />

        <nav aria-label="Utama" className="hidden items-center gap-8 lg:flex">
          {NAV.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={`text-sm transition-colors duration-150 ${light ? 'text-white/75 hover:text-white' : 'text-ink-2 hover:text-ink'}`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#dealer"
            className={`hidden h-9 items-center rounded-lg px-4 text-sm font-medium transition-colors duration-150 sm:inline-flex ${
              light ? 'bg-white text-ink hover:bg-white/90' : 'bg-orange-ink text-white hover:bg-orange-press'
            }`}
          >
            Jadi mitra dealer
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            className={`grid size-10 place-items-center rounded-lg transition-colors duration-150 lg:hidden ${
              light ? 'text-white hover:bg-white/10' : 'text-ink-2 hover:bg-mist'
            }`}
          >
            {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Utama" className="border-t border-ink/8 bg-white px-4 py-2 lg:hidden">
          {NAV.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="flex h-11 items-center rounded-lg px-2 text-[15px] text-ink-2 hover:bg-mist hover:text-ink"
            >
              {label}
            </a>
          ))}
          <a
            href="#dealer"
            onClick={() => setOpen(false)}
            className="my-2 flex h-11 items-center justify-center rounded-lg bg-orange-ink text-[15px] font-medium text-white sm:hidden"
          >
            Jadi mitra dealer
          </a>
        </nav>
      )}
    </header>
  )
}
