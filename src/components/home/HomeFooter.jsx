import { ArrowUp } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'

const CURRENT_YEAR = new Date().getFullYear()

export function HomeFooter({ brand, channels, footer }) {
  const githubChannel = channels.find((c) => c.id === 'github')
  const linkedinChannel = channels.find((c) => c.id === 'linkedin')

  return (
    <footer className="border-line/70 border-t py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          <span className="text-ink font-medium">{brand.name}</span>
          <span className="text-line">·</span>
          <span className="text-subtle">
            © {CURRENT_YEAR} {footer.rights}
          </span>
        </div>

        <div className="flex items-center gap-5 text-xs">
          {githubChannel && (
            <a
              href={githubChannel.href}
              target="_blank"
              rel="noreferrer"
              aria-label={githubChannel.label}
              className="text-muted hover:text-ink transition-colors"
            >
              <FaGithub className="h-4 w-4" />
            </a>
          )}
          {linkedinChannel && (
            <a
              href={linkedinChannel.href}
              target="_blank"
              rel="noreferrer"
              aria-label={linkedinChannel.label}
              className="text-muted hover:text-ink transition-colors"
            >
              <FaLinkedinIn className="h-4 w-4" />
            </a>
          )}
          <a
            href="#inicio"
            className="text-muted hover:text-brand inline-flex items-center gap-1 font-medium transition-colors"
          >
            <span>{footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
