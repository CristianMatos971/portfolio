import { ArrowUpRight, ChevronLeft, ChevronRight, Image as ImageIcon, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { cx, SURFACE_ACTION, TechBadge } from '../ui'

function renderInlineMarkdown(text) {
  const parts = String(text).split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="text-ink font-semibold">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={index}
          className="border-line bg-canvas text-brand rounded border px-1.5 py-0.5 font-mono text-[11px]"
        >
          {part.slice(1, -1)}
        </code>
      )
    }
    return part
  })
}

function SimpleMarkdown({ content }) {
  const blocks = useMemo(() => {
    const lines = String(content ?? '').split('\n')
    const result = []
    let listItems = []

    const flushList = () => {
      if (listItems.length > 0) {
        result.push({ type: 'list', items: listItems })
        listItems = []
      }
    }

    for (const rawLine of lines) {
      const line = rawLine.trim()
      if (!line) {
        flushList()
        continue
      }
      if (line.startsWith('### ')) {
        flushList()
        result.push({ type: 'h3', text: line.slice(4) })
      } else if (line.startsWith('## ')) {
        flushList()
        result.push({ type: 'h2', text: line.slice(3) })
      } else if (line.startsWith('- ')) {
        listItems.push(line.slice(2))
      } else {
        flushList()
        result.push({ type: 'p', text: line })
      }
    }
    flushList()
    return result
  }, [content])

  return (
    <div className="space-y-2.5 text-[13px] leading-relaxed">
      {blocks.map((block, index) => {
        if (block.type === 'h2') {
          return (
            <h3 key={index} className="text-ink pt-0.5 text-sm font-semibold">
              {block.text}
            </h3>
          )
        }
        if (block.type === 'h3') {
          return (
            <h4 key={index} className="text-subtle pt-0.5 font-mono text-[11px] font-medium tracking-wider uppercase">
              {block.text}
            </h4>
          )
        }
        if (block.type === 'list') {
          return (
            <ul key={index} className="text-muted space-y-1.5 pl-4">
              {block.items.map((item, idx) => (
                <li key={idx} className="marker:text-brand/70 list-disc">
                  {renderInlineMarkdown(item)}
                </li>
              ))}
            </ul>
          )
        }
        return (
          <p key={index} className="text-muted">
            {renderInlineMarkdown(block.text)}
          </p>
        )
      })}
    </div>
  )
}

export function ProjectDetailModal({ project, lang, categoryLabel, draftLabel, featuredLabel, copy, onClose }) {
  const images = useMemo(() => {
    if (!project) return []
    const items = []
    if (project.images?.cover?.src) items.push(project.images.cover)
    if (Array.isArray(project.images?.gallery)) {
      for (const img of project.images.gallery) {
        if (img?.src) items.push(img)
      }
    }
    return items
  }, [project])

  const [activeImageIndex, setActiveImageIndex] = useState(0)

  useEffect(() => {
    if (!project) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (images.length > 1 && event.key === 'ArrowRight') {
        setActiveImageIndex((prev) => (prev + 1) % images.length)
      } else if (images.length > 1 && event.key === 'ArrowLeft') {
        setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose, images.length])

  if (!project) return null

  const hasMultipleImages = images.length > 1
  const goToPreviousImage = () => setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length)
  const goToNextImage = () => setActiveImageIndex((prev) => (prev + 1) % images.length)

  const title = project.title?.[lang] || project.title?.pt || project.id
  const subtitle = project.subtitle?.[lang] || project.subtitle?.pt || ''
  const description = project.description?.[lang] || project.description?.pt || ''
  const activeImage = images[activeImageIndex] ?? images[0] ?? null
  const validLinks = (project.links ?? []).filter((link) => link?.url)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-detail-title"
        className="border-line bg-surface flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="border-line/80 bg-canvas/40 flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="text-brand tracking-wider uppercase">{categoryLabel}</span>
              {project.featured && (
                <>
                  <span className="text-line">·</span>
                  <span className="text-muted">{featuredLabel}</span>
                </>
              )}
              {project.status === 'draft' && (
                <>
                  <span className="text-line">·</span>
                  <span className="text-warning">{draftLabel}</span>
                </>
              )}
            </div>
            <h2 id="project-detail-title" className="text-ink truncate text-lg font-semibold tracking-tight sm:text-xl">
              {title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {validLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className={cx(SURFACE_ACTION, 'text-ink hover:text-brand hidden px-3 sm:inline-flex')}
              >
                {link.label?.[lang] || link.label?.pt || link.url}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.close}
              className={cx(SURFACE_ACTION, 'w-8 shrink-0 cursor-pointer')}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid gap-5 overflow-y-auto p-5 lg:grid-cols-12 lg:items-start lg:overflow-visible">
          <div className="space-y-3 lg:col-span-7">
            <div className="border-line/80 bg-surface-elevated/60 group relative aspect-[16/9] max-h-[340px] w-full overflow-hidden rounded-md border">
              {activeImage ? (
                <img
                  src={activeImage.src}
                  alt={activeImage.alt?.[lang] || activeImage.alt?.pt || title}
                  onClick={hasMultipleImages ? goToNextImage : undefined}
                  className={cx('h-full w-full object-contain', hasMultipleImages && 'cursor-pointer')}
                />
              ) : (
                <div className="text-subtle flex h-full w-full items-center justify-center">
                  <ImageIcon className="h-8 w-8" />
                </div>
              )}

              {hasMultipleImages && (
                <>
                  <button
                    type="button"
                    onClick={goToPreviousImage}
                    aria-label={copy.previousImage}
                    className="border-line/70 bg-canvas/65 text-ink/85 hover:bg-canvas/90 hover:text-ink focus-visible:ring-brand/60 absolute top-1/2 left-2.5 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md border opacity-75 backdrop-blur-xs transition-all group-hover:opacity-100 focus:opacity-100 focus:outline-none focus-visible:ring-2"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goToNextImage}
                    aria-label={copy.nextImage}
                    className="border-line/70 bg-canvas/65 text-ink/85 hover:bg-canvas/90 hover:text-ink focus-visible:ring-brand/60 absolute top-1/2 right-2.5 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md border opacity-75 backdrop-blur-xs transition-all group-hover:opacity-100 focus:opacity-100 focus:outline-none focus-visible:ring-2"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <span className="border-line/70 bg-canvas/75 text-muted pointer-events-none absolute right-2.5 bottom-2 rounded border px-1.5 py-0.5 font-mono text-[10px] backdrop-blur-xs">
                    {activeImageIndex + 1} / {images.length}
                  </span>
                </>
              )}
            </div>

            {hasMultipleImages && (
              <div className="flex flex-wrap gap-2">
                {images.map((img, idx) => (
                  <button
                    key={`${img.src}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={cx(
                      'bg-surface-elevated/60 h-11 w-18 cursor-pointer overflow-hidden rounded border transition-all',
                      idx === activeImageIndex
                        ? 'border-brand ring-brand/40 ring-1'
                        : 'border-line/80 opacity-65 hover:opacity-100',
                    )}
                  >
                    <img
                      src={img.src}
                      alt={img.alt?.[lang] || img.alt?.pt || `${title} ${idx + 1}`}
                      className="h-full w-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}

            {(project.technologies.length > 0 || project.client) && (
              <div className="border-line/80 flex flex-wrap items-center justify-between gap-3 border-t pt-3">
                {project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((techId) => (
                      <TechBadge key={techId} id={techId} variant="subtle" />
                    ))}
                  </div>
                )}

                {project.client && (
                  <span className="text-subtle text-xs">
                    {copy.client}: <strong className="text-muted font-medium">{project.client}</strong>
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="space-y-3 lg:col-span-5 lg:max-h-[430px] lg:overflow-y-auto lg:pr-1">
            {subtitle && <p className="text-ink text-sm leading-relaxed font-medium">{subtitle}</p>}

            <SimpleMarkdown content={description} />

            {validLinks.length > 0 && (
              <div className="border-line/80 flex flex-wrap gap-2 border-t pt-3 sm:hidden">
                {validLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className={cx(SURFACE_ACTION, 'text-ink hover:text-brand px-3')}
                  >
                    {link.label?.[lang] || link.label?.pt || link.url}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
