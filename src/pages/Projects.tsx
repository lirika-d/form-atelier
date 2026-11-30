import { useState } from 'react'
import { ProjectCard } from '@/components/ProjectCard'
import { Reveal } from '@/components/Reveal'
import { cn } from '@/lib/cn'
import { projects } from '@/lib/content'

const filters = ['Все', 'Частный дом', 'Общественная архитектура', 'Интерьер'] as const

type Filter = (typeof filters)[number]

export function Projects() {
  const [filter, setFilter] = useState<Filter>('Все')
  const visible = filter === 'Все' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section className="mx-auto w-full max-w-[1280px] px-5 py-16 md:px-10 md:py-24">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <h1 className="font-display text-4xl font-medium tracking-tight md:text-7xl">Проекты</h1>
        <p className="font-mono text-sm text-muted">
          {visible.length} из {projects.length} · 2021–2025
        </p>
      </Reveal>

      <Reveal className="mt-8 flex flex-wrap gap-3">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            aria-pressed={filter === item}
            className={cn(
              'border px-4 py-2 text-sm tracking-wide transition-colors duration-200',
              filter === item
                ? 'border-ink bg-ink text-bg'
                : 'border-line text-muted hover:border-ink hover:text-ink',
            )}
          >
            {item}
          </button>
        ))}
      </Reveal>

      <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {visible.map((project, index) => (
          <Reveal key={project.slug} className={cn(index % 2 === 1 && 'md:mt-20')}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
