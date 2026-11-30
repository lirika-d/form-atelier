import { Link } from 'react-router-dom'
import { Reveal } from '@/components/Reveal'
import { img, quotes, stages } from '@/lib/content'

const principles = [
  {
    title: 'Участок первичен',
    text: 'Рельеф, свет, деревья и соседи — не помехи, а материал. Дом, который спорит с местом, проигрывает всегда.',
  },
  {
    title: 'Меньше, но точнее',
    text: 'Мы убираем из проекта всё, без чего можно прожить. Остаётся суть: пропорции, свет, материал, деталь.',
  },
  {
    title: 'Честные материалы',
    text: 'Дерево выглядит как дерево, камень — как камень. Никаких имитаций: время работает на честные поверхности.',
  },
  {
    title: 'Дом должен стареть красиво',
    text: 'Мы проектируем не на фотосессию, а на десятилетия: патина, ремонтопригодность и простые узлы важнее эффекта.',
  },
]

const team = [
  { name: 'Анна Форман', role: 'Основатель, главный архитектор' },
  { name: 'Марк Ателье', role: 'Партнёр, руководитель проектов' },
  { name: 'Елена Светлова', role: 'Архитектор-конструктор' },
  { name: 'Игорь Лапин', role: 'Руководитель авторского надзора' },
]

export function Studio() {
  return (
    <>
      <section className="mx-auto w-full max-w-[1280px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Студия</p>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-medium leading-[1.05] tracking-tight md:text-7xl">
            Девять лет проектируем тишину, свет и пропорцию
          </h1>
        </Reveal>
        <Reveal className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12">
          <p className="leading-relaxed text-muted md:col-span-5 md:col-start-8">
            FORM / ATELIER основана в 2016 году в Санкт-Петербурге. Мы — независимая студия: не гонимся за объёмом
            заказов и ведём не больше шести проектов одновременно, чтобы каждый получил главного архитектора, а не
            «свободного сотрудника».
          </p>
        </Reveal>
      </section>

      <section className="mx-auto w-full max-w-[1280px] px-5 md:px-10">
        <Reveal>
          <img
            src={img('photo-1493397212122-2b85dda8106b')}
            alt="Белые гнутые поверхности — деталь фасада павильона"
            className="aspect-[21/9] w-full object-cover"
            loading="lazy"
          />
        </Reveal>
      </section>

      <section className="mx-auto w-full max-w-[1280px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <h2 className="font-display text-3xl font-medium tracking-tight md:text-5xl">Принципы</h2>
        </Reveal>
        <div className="mt-10 grid gap-x-8 gap-y-10 md:mt-14 md:grid-cols-2">
          {principles.map((principle, index) => (
            <Reveal key={principle.title}>
              <div className="border-t border-line pt-6">
                <span className="text-sm text-accent">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 font-display text-xl font-medium md:text-2xl">{principle.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-muted">{principle.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto w-full max-w-[1280px] px-5 py-16 md:px-10 md:py-24">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Этапы</p>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-tight md:text-5xl">Как идёт работа</h2>
          </Reveal>
          <div className="mt-10 md:mt-14">
            {stages.map((stage, index) => (
              <Reveal key={stage.title}>
                <div className="grid gap-2 border-t border-line py-6 md:grid-cols-12 md:items-baseline md:py-8">
                  <span className="font-mono text-sm text-accent md:col-span-1">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-xl font-medium md:col-span-4">{stage.title}</h3>
                  <p className="font-mono text-sm text-muted md:col-span-3">{stage.duration}</p>
                  <p className="leading-relaxed text-muted md:col-span-4">
                    На руках: <span className="text-ink">{stage.result}</span>
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="mx-auto w-full max-w-[1280px] px-5 py-16 md:px-10 md:py-24">
          <Reveal>
            <h2 className="font-display text-3xl font-medium tracking-tight md:text-5xl">Команда</h2>
          </Reveal>
          <div className="mt-10 md:mt-14">
            {team.map((person) => (
              <Reveal key={person.name}>
                <div className="grid gap-1 border-t border-line py-6 md:grid-cols-12 md:items-baseline">
                  <h3 className="font-display text-xl font-medium md:col-span-5">{person.name}</h3>
                  <p className="text-muted md:col-span-7">{person.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1280px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Клиенты говорят</p>
        </Reveal>
        <div className="mt-10 md:mt-14">
          {quotes.map((quote) => (
            <Reveal key={quote.author}>
              <figure className="border-t border-line py-10 md:py-12">
                <blockquote className="max-w-4xl font-display text-2xl font-normal italic leading-snug tracking-tight md:text-[32px]">
                  «{quote.text}»
                </blockquote>
                <figcaption className="mt-6 font-mono text-xs uppercase tracking-[0.15em] text-muted">
                  {quote.author}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1280px] px-5 py-16 text-center md:px-10 md:py-24">
        <Reveal>
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight md:text-5xl">
            Хотите работать с нами — или у нас?
          </h2>
          <Link
            to="/contact"
            className="mt-10 inline-block border border-ink px-10 py-4 text-sm uppercase tracking-[0.2em] transition-colors duration-200 hover:bg-ink hover:text-bg"
          >
            Написать студии
          </Link>
        </Reveal>
      </section>
    </>
  )
}
