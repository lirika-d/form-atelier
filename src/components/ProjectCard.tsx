import { Link } from 'react-router-dom'
import { cn } from '@/lib/cn'
import type { Project } from '@/lib/content'

export function ProjectCard({ project, className }: { project: Project; className?: string }) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className={cn('group block focus-visible:outline-none', className)}
      aria-label={`Проект «${project.title}»`}
    >
      <div className="overflow-hidden bg-surface">
        <img
          src={project.cover}
          alt={`${project.title} — ${project.category.toLowerCase()}, ${project.location}`}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex items-baseline justify-between gap-4 border-b border-line py-4">
        <div>
          <h3 className="font-display text-xl font-medium transition-colors duration-200 group-hover:text-accent md:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-muted">
            {project.category} · {project.location}
          </p>
        </div>
        <span className="shrink-0 text-sm text-muted">{project.year}</span>
      </div>
    </Link>
  )
}
