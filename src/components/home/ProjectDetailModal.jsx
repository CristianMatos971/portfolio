import { ArrowUpRight, Image as ImageIcon, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { getTechnologyLabel } from '../../lib/projects/technologies'
import { cx } from '../ui'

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
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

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
        <div className="border-line bg-canvas/40 flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3">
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
                className="border-line bg-surface-elevated text-ink hover:border-brand/60 hover:text-brand hidden h-8 items-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-colors sm:inline-flex"
              >
                {link.label?.[lang] || link.label?.pt || link.url}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.close}
              className="border-line bg-surface-elevated text-muted hover:text-ink inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid gap-5 overflow-y-auto p-5 lg:grid-cols-12 lg:items-start lg:overflow-visible">
          <div className="space-y-3 lg:col-span-7">
            <div className="border-line bg-canvas aspect-[16/10] max-h-[340px] w-full overflow-hidden rounded-md border">
              {activeImage ? (
                <img
                  src={activeImage.src}
                  alt={activeImage.alt?.[lang] || activeImage.alt?.pt || title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="text-subtle flex h-full w-full items-center justify-center">
                  <ImageIcon className="h-8 w-8" />
                </div>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex flex-wrap gap-2">
                {images.map((img, idx) => (
                  <button
                    key={`${img.src}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={cx(
                      'h-11 w-18 cursor-pointer overflow-hidden rounded border transition-all',
                      idx === activeImageIndex
                        ? 'border-brand ring-brand/40 ring-1'
                        : 'border-line opacity-65 hover:opacity-100',
                    )}
                  >
                    <img
                      src={img.src}
                      alt={img.alt?.[lang] || img.alt?.pt || `${title} ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {(project.technologies.length > 0 || project.client) && (
              <div className="border-line/70 flex flex-wrap items-center justify-between gap-3 border-t pt-3">
                {project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((techId) => (
                      <span
                        key={techId}
                        className="border-line bg-surface-elevated text-muted rounded border px-2 py-0.5 font-mono text-[11px]"
                      >
                        {getTechnologyLabel(techId)}
                      </span>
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
              <div className="border-line/70 flex flex-wrap gap-2 border-t pt-3 sm:hidden">
                {validLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="border-line bg-surface-elevated text-ink hover:border-brand/60 hover:text-brand inline-flex h-8 items-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-colors"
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
