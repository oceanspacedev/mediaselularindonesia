import { NAV } from '../data'
import { Wordmark } from './Header'

export default function Footer() {
  return (
    <footer className="border-t border-ink/8">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-xs text-sm leading-6 text-ink-2">
              PT Media Selular Indonesia, distributor smartphone sejak 28 Maret 2013. Cirebon, Jawa Barat
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-3">
            {NAV.map(([label, href]) => (
              <a key={href} href={href} className="text-sm text-ink-2 transition-colors duration-150 hover:text-ink">
                {label}
              </a>
            ))}
          </nav>
        </div>
        <p className="mt-12 border-t border-ink/8 pt-6 text-xs text-ink-3">© 2026 PT Media Selular Indonesia</p>
      </div>
    </footer>
  )
}
