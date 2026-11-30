import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-[1280px] flex-col items-start gap-8 px-5 py-24 md:px-10 md:py-40">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Ошибка 404</p>
      <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-tight md:text-7xl">
        Такой страницы не построили
      </h1>
      <p className="max-w-xl leading-relaxed text-muted">
        Возможно, ссылка устарела или в адресе опечатка. Начните с главной — оттуда всё в два клика.
      </p>
      <Link
        to="/"
        className="border border-ink px-10 py-4 text-sm uppercase tracking-[0.2em] transition-colors duration-200 hover:bg-ink hover:text-bg"
      >
        На главную
      </Link>
    </section>
  )
}
