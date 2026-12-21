import { Plus, X } from 'lucide-react'
import { useState } from 'react'
import { Button, Input } from '../../components/ui'

export function TechnologiesEditor({ technologies, copy, onChange }) {
  const [draftTech, setDraftTech] = useState('')

  const commitDraft = () => {
    const entries = draftTech
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)

    if (entries.length === 0) return

    const existingLower = new Set(
      technologies.map((item) => item.toLowerCase()),
    )
    const additions = []
    for (const entry of entries) {
      if (!existingLower.has(entry.toLowerCase())) {
        existingLower.add(entry.toLowerCase())
        additions.push(entry)
      }
    }

    if (additions.length > 0) {
      onChange([...technologies, ...additions])
    }
    setDraftTech('')
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      commitDraft()
    }
  }

  const handleRemove = (indexToRemove) => {
    onChange(technologies.filter((_, idx) => idx !== indexToRemove))
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Input
          value={draftTech}
          onChange={(event) => setDraftTech(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={copy.placeholder}
        />
        <Button
          variant="secondary"
          onClick={commitDraft}
          disabled={!draftTech.trim()}
          className="shrink-0"
        >
          <Plus className="h-4 w-4" />
          {copy.addAction}
        </Button>
      </div>

      {technologies.length === 0 ? (
        <p className="text-muted text-xs">{copy.emptyHint}</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, index) => (
            <span
              key={`${tech}-${index}`}
              className="border-line bg-canvas text-ink inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium"
            >
              {tech}
              <button
                type="button"
                onClick={() => handleRemove(index)}
                aria-label={`${copy.removeAria}: ${tech}`}
                className="text-muted hover:bg-surface-hover hover:text-danger cursor-pointer rounded-full p-0.5 transition-colors"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
