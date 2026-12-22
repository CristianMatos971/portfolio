import { Menu, Wrench, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { LanguageToggle } from '../LanguageToggle'
import { ThemeToggle } from '../ThemeToggle'
import { cx } from '../ui'

const NAV_ITEMS = [
  { id: 'inicio', key: 'home' },
  { id: 'sobre', key: 'about' },
  { id: 'projetos', key: 'projects' },
  { id: 'contato', key: 'contact' },
]

export function HomeHeader({ brand, nav }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeId, setActiveId] = useState('inicio')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean)
    if (sections.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] },
    )

    for (const section of sections) {
      observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-40 transition-colors duration-200',
        isScrolled || menuOpen
          ? 'border-line/80 bg-canvas/88 border-b backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#inicio"
          className="text-ink focus-visible:ring-brand/60 inline-flex items-center gap-2.5 rounded-sm text-sm font-semibold tracking-tight transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2"
        >
          <span className="border-line bg-surface-elevated text-brand flex h-7 w-7 items-center justify-center rounded border font-mono text-[11px] font-medium">
            {brand.monogram}
          </span>
          <span>{brand.name}</span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex lg:gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={cx(
                  'focus-visible:ring-brand/60 relative py-1 text-sm transition-colors focus:outline-none focus-visible:ring-2',
                  isActive ? 'text-ink font-medium' : 'text-muted hover:text-ink',
                )}
              >
                {nav[item.key]}
                {isActive && <span aria-hidden="true" className="bg-brand absolute inset-x-0 -bottom-0.5 h-px" />}
              </a>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {import.meta.env.DEV && (
            <Link
              to="/admin"
              className="border-line bg-surface text-muted hover:border-brand/50 hover:text-ink inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors"
            >
              <Wrench className="text-brand h-3 w-3" />
              {nav.adminDev}
            </Link>
          )}
          <ThemeToggle />
          <LanguageToggle />
          <a
            href="#contato"
            className="border-line bg-surface-elevated text-ink hover:border-brand/60 hover:text-brand focus-visible:ring-brand/60 inline-flex h-8 items-center rounded-md border px-3 text-xs font-medium tracking-wide transition-colors focus:outline-none focus-visible:ring-2"
          >
            {nav.cta}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? nav.closeMenu : nav.openMenu}
          className="border-line bg-surface text-ink hover:bg-surface-hover focus-visible:ring-brand/60 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border transition-colors focus:outline-none focus-visible:ring-2 md:hidden"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-nav-menu" className="border-line/80 bg-canvas/95 border-t px-5 py-4 backdrop-blur-md md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={cx(
                    'rounded-md px-3 py-2.5 text-sm transition-colors',
                    isActive
                      ? 'bg-surface-elevated text-ink font-medium'
                      : 'text-muted hover:bg-surface hover:text-ink',
                  )}
                >
                  {nav[item.key]}
                </a>
              )
            })}
            <div className="border-line/70 mt-2 flex flex-col gap-2.5 border-t pt-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ThemeToggle />
                  <LanguageToggle />
                </div>
                {import.meta.env.DEV && (
                  <Link
                    to="/admin"
                    onClick={() => setMenuOpen(false)}
                    className="border-line bg-surface text-muted hover:text-ink inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium"
                  >
                    <Wrench className="text-brand h-3.5 w-3.5" />
                    {nav.adminDev}
                  </Link>
                )}
              </div>
              <a
                href="#contato"
                onClick={() => setMenuOpen(false)}
                className="border-line bg-surface-elevated text-ink hover:border-brand/60 inline-flex h-10 items-center justify-center rounded-md border text-sm font-medium transition-colors"
              >
                {nav.cta}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
