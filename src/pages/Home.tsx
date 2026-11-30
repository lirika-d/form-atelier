import { Link } from 'react-router-dom'
import { ProjectCard } from '@/components/ProjectCard'
import { Reveal } from '@/components/Reveal'
import { projects, services, stages } from '@/lib/content'

const stats = [
  { value: '9', label: 'лет практики' },
  { value: '40+', label: 'реализованных объектов' },
  { value: '12', label: 'архитектурных премий' },
]

export function Home() {
  const featured = projects.slice(0, 3)

  return (
    <>
      <section className="mx-auto w-full max-w-[1280px] px-5 pt-16 md:px-10 md:pt-28">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Архитектурная студия — Санкт-Петербург</p>
        </Reveal>
        <Reveal>
          <h1 className="mt-6 max-w-5xl font-display text-[42px] font-medium leading-[1.05] tracking-tight md:text-7xl lg:text-[88px]">
            Архитектура, в которой живут
          </h1>
        </Reveal>
        <Reveal className="mt-8 flex flex-col gap-8 md:mt-12 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl text-base leading-relaxed text-muted md:text-lg">
            Проектируем частные дома, общественные здания и интерьеры — спокойную, точную архитектуру, которая
            переживает моду и служит десятилетиями.
          </p>
          <Link
            to="/projects"
            className="w-fit shrink-0 border-b border-ink pb-1 text-sm uppercase tracking-[0.2em] transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            Смотреть проекты
          </Link>
        </Reveal>
      </section>

      <section className="mx-auto mt-14 w-full max-w-[1280px] px-5 md:mt-20 md:px-10">
        <Reveal>
          <img
            src="/images/photo-1600585154340-be6161a56a0c.jpg"
            alt="Дом на сосновом склоне — частный дом студии FORM / ATELIER"
            className="aspect-[16/9] w-full object-cover md:aspect-[21/10]"
          />
        </Reveal>
        <div className="grid grid-cols-3 gap-6 border-b border-line py-8 md:py-10">
          {stats.map((stat) => (
            <Reveal key={stat.label}>
              <p className="font-display text-3xl font-medium md:text-5xl">{stat.value}</p>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-muted md:text-sm">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1280px] px-5 py-16 md:px-10 md:py-28">
        <Reveal className="flex items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">01 / Проекты</p>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-tight md:text-5xl">Избранные проекты</h2>
          </div>
          <Link
            to="/projects"
            className="hidden shrink-0 border-b border-ink pb-1 text-sm uppercase tracking-[0.2em] transition-colors duration-200 hover:border-accent hover:text-accent md:inline-block"
          >
            Все проекты
          </Link>
        </Reveal>
        <div className="mt-10 grid gap-x-8 gap-y-12 md:mt-14 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <ProjectCard project={featured[0]} />
          </Reveal>
          <Reveal className="md:col-span-5 md:mt-24">
            <ProjectCard project={featured[1]} />
          </Reveal>
          <Reveal className="md:col-span-6 md:col-start-4">
            <ProjectCard project={featured[2]} />
          </Reveal>
        </div>
        <Link
          to="/projects"
          className="mt-10 inline-block border-b border-ink pb-1 text-sm uppercase tracking-[0.2em] transition-colors duration-200 hover:border-accent hover:text-accent md:hidden"
        >
          Все проекты
        </Link>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto w-full max-w-[1280px] px-5 py-16 md:px-10 md:py-24">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">02 / Услуги</p>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-tight md:text-5xl">Что мы делаем</h2>
          </Reveal>
          <div className="mt-10 md:mt-14">
            {services.map((service, index) => (
              <Reveal key={service.title}>
                <div className="grid gap-3 border-t border-line py-7 md:grid-cols-12 md:items-baseline md:py-9">
                  <span className="text-sm text-accent md:col-span-1">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="font-display text-xl font-medium md:col-span-4 md:text-2xl">{service.title}</h3>
                  <p className="leading-relaxed text-muted md:col-span-7">{service.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line pt-7 font-mono text-xs uppercase tracking-[0.15em] text-muted md:mt-12">
              {stages.map((stage, index) => (
                <span key={stage.title} className="flex items-center gap-3">
                  {index > 0 && <span className="text-accent">→</span>}
                  <span>
                    {stage.title} <span className="text-ink">· {stage.duration}</span>
                  </span>
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <Link
              to="/services"
              className="mt-8 inline-block border-b border-ink pb-1 text-sm uppercase tracking-[0.2em] transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              Услуги и этапы работы
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1280px] gap-10 px-5 py-16 md:grid-cols-12 md:px-10 md:py-28">
        <Reveal className="md:col-span-5">
          <img
            src="/images/photo-1486718448742-163732cd1544.jpg"
            alt="Павильон Терра — фасад из терракотовых ламелей"
            className="aspect-[3/4] w-full object-cover"
            loading="lazy"
          />
        </Reveal>
        <Reveal className="flex flex-col justify-center md:col-span-6 md:col-start-7">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">03 / Студия</p>
          <h2 className="mt-6 font-display text-3xl font-medium leading-tight tracking-tight md:text-5xl">
            Мы верим в архитектуру, которой не нужно объяснение
          </h2>
          <p className="mt-6 max-w-xl leading-relaxed text-muted">
            FORM / ATELIER — девять лет практики, сорок реализованных объектов и одна привычка: начинать каждый
            проект с участка и человека, а не с картинки. Поэтому наши дома не похожи друг на друга — и все узнаваемы.
          </p>
          <Link
            to="/studio"
            className="mt-8 w-fit border-b border-ink pb-1 text-sm uppercase tracking-[0.2em] transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            О студии
          </Link>
        </Reveal>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto w-full max-w-[1280px] px-5 py-16 text-center md:px-10 md:py-24">
          <Reveal>
            <h2 className="mx-auto max-w-3xl font-display text-3xl font-medium leading-tight tracking-tight md:text-5xl">
              Расскажите о вашем участке — предложим, что на нём построить
            </h2>
            <Link
              to="/contact"
              className="mt-10 inline-block border border-ink px-10 py-4 text-sm uppercase tracking-[0.2em] transition-colors duration-200 hover:bg-ink hover:text-bg"
            >
              Обсудить проект
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
