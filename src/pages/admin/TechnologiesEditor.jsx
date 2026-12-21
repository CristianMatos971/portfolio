import { Search } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { cx, Input, TechBadge } from '../../components/ui'
import { TECHNOLOGIES } from '../../lib/projects/technologies'

export function TechnologiesEditor({ technologies, error, copy, onChange }) {
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(0)
  const containerRef = useRef(null)

  const selectedSet = useMemo(() => new Set(technologies), [technologies])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return TECHNOLOGIES.filter((item) => {
      if (selectedSet.has(item.id)) return false
      if (!q) return true
      return (
        item.label.toLowerCase().includes(q) ||
        item.id.includes(q) ||
        item.group.includes(q)
      )
    })
  }, [query, selectedSet])

  const safeHighlight =
    filtered.length === 0 ? -1 : Math.min(highlightedIndex, filtered.length - 1)

  useEffect(() => {
    if (!isOpen) return undefined
    const handlePointerDown = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handlePointerDown)
    return () => document.removeEventListener('mousedown', handlePointerDown)
  }, [isOpen])

  const selectTechnology = (techId) => {
    if (selectedSet.has(techId)) return
    onChange([...technologies, techId])
    setQuery('')
    setHighlightedIndex(0)
  }

  const handleRemove = (indexToRemove) => {
    onChange(technologies.filter((_, idx) => idx !== indexToRemove))
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setIsOpen(true)
      if (filtered.length > 0) {
        setHighlightedIndex((prev) => (prev + 1) % filtered.length)
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setIsOpen(true)
      if (filtered.length > 0) {
        setHighlightedIndex((prev) =>
          prev <= 0 ? filtered.length - 1 : prev - 1,
        )
      }
    } else if (event.key === 'Enter') {
      event.preventDefault()
      if (isOpen && safeHighlight >= 0 && filtered[safeHighlight]) {
        selectTechnology(filtered[safeHighlight].id)
      }
    } else if (event.key === 'Escape') {
      setIsOpen(false)
    }
  }

  return (
    <div ref={containerRef} className="space-y-2.5">
      <div className="relative">
        <Search className="text-muted pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2" />
        <Input
          role="combobox"
          aria-expanded={isOpen}
          aria-autocomplete="list"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value)
            setHighlightedIndex(0)
            setIsOpen(true)
          }}
          onKeyDown={handleKeyDown}
          placeholder={copy.placeholder}
          invalid={Boolean(error)}
          className="pl-8"
        />

        {isOpen && (
          <div
            role="listbox"
            className="border-line bg-surface absolute right-0 left-0 z-30 mt-1 max-h-60 overflow-y-auto rounded-md border p-1 shadow-lg"
          >
            {filtered.length === 0 ? (
              <p className="text-muted px-2.5 py-2 text-xs">{copy.noResults}</p>
            ) : (
              filtered.map((item, index) => {
                const isHighlighted = index === safeHighlight
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isHighlighted}
                    onMouseEnter={() => setHighlightedIndex(index)}
                    onMouseDown={(event) => {
                      event.preventDefault()
                      selectTechnology(item.id)
                    }}
                    className={cx(
                      'flex w-full cursor-pointer items-center justify-between gap-2 rounded px-2.5 py-1.5 text-left text-xs transition-colors',
                      isHighlighted
                        ? 'bg-brand/15 text-ink'
                        : 'text-ink hover:bg-surface-hover',
                    )}
                  >
                    <span className="truncate font-medium">{item.label}</span>
                    <span className="text-muted shrink-0 font-mono text-[10px]">
                      {item.id}
                    </span>
                  </button>
                )
              })
            )}
          </div>
        )}
      </div>

      {error && (
        <p className="text-danger text-xs" role="alert">
          {error}
        </p>
      )}

      {technologies.length === 0 ? (
        <p className="text-muted text-xs">{copy.emptyHint}</p>
      ) : (
        <div className="flex flex-wrap gap-1.5">
          {technologies.map((techId, index) => (
            <TechBadge
              key={`${techId}-${index}`}
              id={techId}
              removeAriaLabel={copy.removeAria}
              onRemove={() => handleRemove(index)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
