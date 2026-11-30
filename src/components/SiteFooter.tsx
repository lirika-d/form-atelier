import { Link } from 'react-router-dom'

const footerLinks = [
  { to: '/projects', label: 'Проекты' },
  { to: '/studio', label: 'Студия' },
  { to: '/services', label: 'Услуги' },
  { to: '/contact', label: 'Контакт' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid w-full max-w-[1400px] gap-10 px-5 py-14 md:grid-cols-3 md:px-10">
        <div>
          <p className="font-display text-xl font-semibold tracking-tight">
            FORM<span className="text-accent"> / </span>ATELIER
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Независимая архитектурная студия. Частные дома, общественная архитектура и премиальные интерьеры.
          </p>
        </div>
        <nav className="flex flex-col gap-3" aria-label="Навигация в футере">
          {footerLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="w-fit text-sm text-muted transition-colors duration-200 hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col gap-3 text-sm text-muted">
          <a href="mailto:hello@form-atelier.ru" className="w-fit transition-colors duration-200 hover:text-ink">
            hello@form-atelier.ru
          </a>
          <a href="tel:+78120000000" className="w-fit transition-colors duration-200 hover:text-ink">
            +7 (812) 000-00-00
          </a>
          <p>Санкт-Петербург, наб. реки Мойки, 42</p>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-2 px-5 py-6 text-xs text-muted md:flex-row md:items-center md:justify-between md:px-10">
          <p>© 2026 FORM / ATELIER</p>
          <p>Демонстрационный проект: студия и проекты вымышлены.</p>
        </div>
      </div>
    </footer>
  )
}
