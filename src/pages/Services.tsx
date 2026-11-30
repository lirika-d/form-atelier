import { Link } from 'react-router-dom'
import { Reveal } from '@/components/Reveal'
import { services, stages } from '@/lib/content'

export function Services() {
  return (
    <>
      <section className="mx-auto w-full max-w-[1280px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Услуги</p>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-medium leading-[1.05] tracking-tight md:text-7xl">
            Три направления, один стандарт качества
          </h1>
        </Reveal>

        <div className="mt-14 md:mt-20">
          {services.map((service, index) => (
            <Reveal key={service.title}>
              <div className="grid gap-4 border-t border-line py-8 md:grid-cols-12 md:items-baseline md:py-12">
                <span className="text-sm text-accent md:col-span-1">{String(index + 1).padStart(2, '0')}</span>
                <h2 className="font-display text-2xl font-medium md:col-span-4 md:text-3xl">{service.title}</h2>
                <p className="max-w-xl leading-relaxed text-muted md:col-span-6 md:col-start-7">{service.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto w-full max-w-[1280px] px-5 py-16 md:px-10 md:py-24">
          <Reveal>
            <h2 className="font-display text-3xl font-medium tracking-tight md:text-5xl">Этапы работы</h2>
          </Reveal>
          <div className="mt-10 md:mt-14">
            {stages.map((stage, index) => (
              <Reveal key={stage.title}>
                <div className="grid gap-2 border-t border-line py-6 md:grid-cols-12 md:items-baseline md:py-8">
                  <span className="text-sm text-accent md:col-span-1">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="font-display text-xl font-medium md:col-span-4">{stage.title}</h3>
                  <p className="max-w-xl leading-relaxed text-muted md:col-span-7">{stage.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1280px] px-5 py-16 text-center md:px-10 md:py-24">
        <Reveal>
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight md:text-5xl">
            Первый шаг — просто разговор
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-muted">
            Встречаемся или созваниваемся на 30–40 минут. Смотрим участок или план, говорим честно о возможностях
            и бюджете — и только потом решаем, работаем ли вместе.
          </p>
          <Link
            to="/contact"
            className="mt-10 inline-block border border-ink px-10 py-4 text-sm uppercase tracking-[0.2em] transition-colors duration-200 hover:bg-ink hover:text-bg"
          >
            Записаться на встречу
          </Link>
        </Reveal>
      </section>
    </>
  )
}
