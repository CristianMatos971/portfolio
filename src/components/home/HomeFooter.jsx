import { ArrowUp } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { cx, SURFACE_ACTION } from '../ui'

const CURRENT_YEAR = new Date().getFullYear()

export function HomeFooter({ brand, channels, footer }) {
  const githubChannel = channels.find((c) => c.id === 'github')
  const linkedinChannel = channels.find((c) => c.id === 'linkedin')

  return (
    <footer className="border-line/80 bg-surface/60 border-t py-6">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="border-line bg-surface-elevated text-brand inline-flex h-6 w-6 items-center justify-center rounded border font-mono text-[10px] font-medium">
            {brand.monogram}
          </span>
          <span className="text-ink font-medium">{brand.name}</span>
          <span className="text-line">·</span>
          <span className="text-subtle">
            © {CURRENT_YEAR} {footer.rights}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {githubChannel && (
            <a
              href={githubChannel.href}
              target="_blank"
              rel="noreferrer"
              aria-label={githubChannel.label}
              className={cx(SURFACE_ACTION, 'w-8')}
            >
              <FaGithub className="h-3.5 w-3.5" />
            </a>
          )}
          {linkedinChannel && (
            <a
              href={linkedinChannel.href}
              target="_blank"
              rel="noreferrer"
              aria-label={linkedinChannel.label}
              className={cx(SURFACE_ACTION, 'w-8')}
            >
              <FaLinkedinIn className="h-3.5 w-3.5" />
            </a>
          )}
          <a href="#inicio" className={cx(SURFACE_ACTION, 'hover:text-brand px-3')}>
            <span>{footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
