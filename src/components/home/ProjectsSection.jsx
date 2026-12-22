import { ArrowRight, ArrowUpRight, Image as ImageIcon } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { useMemo, useState } from 'react'
import projectsDocument from '../../data/projects.json'
import { getVisibleProjects } from '../../lib/projects/serialization'
import { getTechnologyLabel } from '../../lib/projects/technologies'
import { cx } from '../ui'
import { ProjectDetailModal } from './ProjectDetailModal'

export function ProjectsSection({ lang, sectionCopy, categoryLabels, statusLabels }) {
  const prefersReducedMotion = useReducedMotion()
  const [selectedProject, setSelectedProject] = useState(null)

  const visibleProjects = useMemo(() => getVisibleProjects(projectsDocument), [])

  return (
    <section id="projetos" className="border-line/70 scroll-mt-20 border-t py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-subtle font-mono text-xs tracking-[0.16em] uppercase">{sectionCopy.eyebrow}</p>
          <h2 className="text-ink mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{sectionCopy.heading}</h2>
          <p className="text-muted mt-3 text-base leading-relaxed">{sectionCopy.supporting}</p>
        </div>

        {visibleProjects.length === 0 ? (
          <p className="text-muted mt-12 text-sm">{sectionCopy.empty}</p>
        ) : (
          <div className="mt-14 space-y-20 lg:mt-16 lg:space-y-24">
            {visibleProjects.map((project, index) => {
              const isReversed = index % 2 === 1
              const title = project.title?.[lang] || project.title?.pt || project.id
              const subtitle = project.subtitle?.[lang] || project.subtitle?.pt || ''
              const categoryLabel = categoryLabels[project.category] ?? project.category
              const validLinks = (project.links ?? []).filter((link) => link?.url)
              const formattedIndex = String(index + 1).padStart(2, '0')
              const cover = project.images?.cover

              const revealProps = prefersReducedMotion
                ? {}
                : {
                    initial: { opacity: 0, y: 20 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, amount: 0.2 },
                    transition: { duration: 0.45, ease: 'easeOut' },
                  }

              return (
                <motion.article
                  key={project.id}
                  {...revealProps}
                  className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                  <div className={cx('lg:col-span-7', isReversed ? 'lg:order-2' : 'lg:order-1')}>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="border-line/80 bg-surface-elevated hover:border-brand/50 focus-visible:ring-brand/60 block w-full cursor-pointer overflow-hidden rounded-lg border text-left transition-colors focus:outline-none focus-visible:ring-2"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        {cover?.src ? (
                          <img
                            src={cover.src}
                            alt={cover.alt?.[lang] || cover.alt?.pt || title}
                            loading={index === 0 ? 'eager' : 'lazy'}
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:group-hover:scale-100"
                          />
                        ) : (
                          <div className="text-subtle flex h-full w-full items-center justify-center">
                            <ImageIcon className="h-8 w-8" />
                          </div>
                        )}
                      </div>
                    </button>
                  </div>

                  <div className={cx('lg:col-span-5', isReversed ? 'lg:order-1' : 'lg:order-2')}>
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                      <span className="text-subtle">{formattedIndex}</span>
                      <span className="text-line">/</span>
                      <span className="text-muted tracking-wider uppercase">{categoryLabel}</span>
                      {project.featured && (
                        <>
                          <span className="text-line">·</span>
                          <span className="text-brand">{sectionCopy.featuredLabel}</span>
                        </>
                      )}
                      {project.status === 'draft' && (
                        <>
                          <span className="text-line">·</span>
                          <span className="text-warning">{statusLabels.draft}</span>
                        </>
                      )}
                    </div>

                    <h3 className="text-ink mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="hover:text-brand cursor-pointer text-left transition-colors"
                      >
                        {title}
                      </button>
                    </h3>

                    <p className="text-muted mt-3.5 text-sm leading-relaxed sm:text-base">{subtitle}</p>

                    {project.technologies.length > 0 && (
                      <ul aria-label={sectionCopy.modal.technologies} className="mt-5 flex flex-wrap gap-1.5">
                        {project.technologies.map((techId) => (
                          <li
                            key={techId}
                            className="border-line/80 bg-surface text-muted rounded border px-2.5 py-0.5 font-mono text-[11px]"
                          >
                            {getTechnologyLabel(techId)}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-ink hover:text-brand focus-visible:ring-brand/60 inline-flex cursor-pointer items-center gap-1.5 rounded-sm text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2"
                      >
                        <span>{sectionCopy.exploreCta}</span>
                        <ArrowRight className="text-brand h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </button>

                      {validLinks.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-muted hover:text-ink inline-flex items-center gap-1 text-xs font-medium transition-colors"
                        >
                          <span>{link.label?.[lang] || link.label?.pt || link.url}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ))}
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        )}
      </div>

      <ProjectDetailModal
        key={selectedProject?.id ?? 'closed'}
        project={selectedProject}
        lang={lang}
        categoryLabel={selectedProject ? (categoryLabels[selectedProject.category] ?? selectedProject.category) : ''}
        draftLabel={statusLabels.draft}
        featuredLabel={sectionCopy.featuredLabel}
        copy={sectionCopy.modal}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
