import { Link, useParams } from 'react-router-dom'
import { Reveal } from '@/components/Reveal'
import { budgetNote, getNextProject, getProject } from '@/lib/content'
import { NotFound } from './NotFound'

export function ProjectPage() {
  const { slug } = useParams<{ slug: string }>()
  const project = slug ? getProject(slug) : undefined

  if (!project) {
    return <NotFound />
  }

  const next = getNextProject(project.slug)
  const meta = [
    { label: 'Категория', value: project.category },
    { label: 'Год', value: project.year },
    { label: 'Локация', value: project.location },
    { label: 'Площадь', value: project.area },
    { label: 'Статус', value: project.status },
  ]

  return (
    <article className="mx-auto w-full max-w-[1280px] px-5 py-12 md:px-10 md:py-20">
      <Reveal>
        <Link
          to="/projects"
          className="text-sm uppercase tracking-[0.2em] text-muted transition-colors duration-200 hover:text-ink"
        >
          ← Все проекты
        </Link>
      </Reveal>

      <Reveal className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
        <h1 className="font-display text-4xl font-medium leading-[1.05] tracking-tight md:col-span-8 md:text-7xl">
          {project.title}
        </h1>
        <p className="max-w-md leading-relaxed text-muted md:col-span-4">{project.lead}</p>
      </Reveal>

      <Reveal className="mt-10">
        <img
          src={project.cover}
          alt={`${project.title} — главный вид`}
          className="aspect-[16/9] w-full object-cover md:aspect-[21/10]"
        />
      </Reveal>

      <Reveal>
        <dl className="grid grid-cols-2 gap-6 border-b border-line py-8 md:grid-cols-5 md:py-10">
          {meta.map((item) => (
            <div key={item.label}>
              <dt className="font-mono text-xs uppercase tracking-[0.15em] text-muted">{item.label}</dt>
              <dd className="mt-2 text-sm font-medium md:text-base">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <div className="grid gap-12 py-12 md:grid-cols-12 md:py-20">
        <Reveal className="md:col-span-3">
          <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-muted">О проекте</h2>
        </Reveal>
        <div className="flex flex-col gap-6 md:col-span-7 md:col-start-5">
          {project.description.map((paragraph) => (
            <Reveal key={paragraph.slice(0, 24)}>
              <p className="text-base leading-relaxed text-ink/80 md:text-lg">{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>

      {project.gallery.length > 0 && (
        <div className={project.gallery.length === 1 ? '' : 'grid gap-6 md:grid-cols-2'}>
          {project.gallery.map((photo, index) => (
            <Reveal key={photo} className={index === 1 && project.gallery.length > 1 ? 'md:mt-12' : undefined}>
              <img
                src={photo}
                alt={`${project.title} — фото ${index + 2}`}
                loading="lazy"
                className={project.gallery.length === 1 ? 'aspect-[21/10] w-full object-cover' : 'aspect-[4/3] w-full object-cover'}
              />
            </Reveal>
          ))}
        </div>
      )}

      <Reveal className="mt-16 border-t border-line pt-10 md:mt-24 md:pt-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl font-medium tracking-tight md:text-3xl">
              Хотите так же — расскажите о своей задаче
            </p>
            <p className="mt-2 text-sm text-muted">{budgetNote}</p>
          </div>
          <Link
            to="/contact"
            className="w-fit shrink-0 border border-ink px-8 py-4 text-sm uppercase tracking-[0.2em] transition-colors duration-200 hover:bg-ink hover:text-bg"
          >
            Обсудить похожий проект
          </Link>
        </div>
      </Reveal>

      <Reveal className="mt-14 border-t border-line pt-10 md:mt-16 md:pt-14">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Следующий проект</p>
        <Link
          to={`/projects/${next.slug}`}
          className="group mt-4 inline-flex items-baseline gap-4"
        >
          <span className="font-display text-3xl font-medium tracking-tight transition-colors duration-200 group-hover:text-accent md:text-5xl">
            {next.title}
          </span>
          <span className="text-2xl transition-transform duration-200 group-hover:translate-x-2 md:text-4xl">→</span>
        </Link>
      </Reveal>
    </article>
  )
}
