import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { cn } from '@/lib/cn'

const navLinks = [
  { to: '/projects', label: 'Проекты' },
  { to: '/studio', label: 'Студия' },
  { to: '/services', label: 'Услуги' },
  { to: '/contact', label: 'Контакт' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-colors duration-300',
        scrolled || menuOpen ? 'border-line bg-bg/90 backdrop-blur-md' : 'border-transparent',
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between px-5 md:h-20 md:px-10">
        <Link to="/" className="font-display text-lg font-medium tracking-tight md:text-xl">
          FORM<span className="text-accent"> / </span>ATELIER
        </Link>
        <nav className="hidden items-center gap-10 md:flex" aria-label="Основная навигация">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'text-sm tracking-wide transition-colors duration-200 hover:text-ink',
                  isActive ? 'text-ink underline underline-offset-8' : 'text-muted',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <Link
          to="/contact"
          className="hidden border border-ink px-5 py-2.5 text-sm tracking-wide transition-colors duration-200 hover:bg-ink hover:text-bg md:inline-block"
        >
          Обсудить проект
        </Link>
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span className={cn('h-px w-6 bg-ink transition-transform duration-200', menuOpen && 'translate-y-[3.5px] rotate-45')} />
          <span className={cn('h-px w-6 bg-ink transition-transform duration-200', menuOpen && '-translate-y-[3px] -rotate-45')} />
        </button>
      </div>
      {menuOpen && (
        <nav className="border-t border-line md:hidden" aria-label="Мобильная навигация">
          <div className="mx-auto flex w-full max-w-[1280px] flex-col px-5 py-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'border-b border-line py-4 text-base last:border-b-0',
                    isActive ? 'text-ink' : 'text-muted',
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-4 w-full border border-ink px-5 py-2.5 text-center text-sm tracking-wide transition-colors duration-200 hover:bg-ink hover:text-bg"
            >
              Обсудить проект
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
