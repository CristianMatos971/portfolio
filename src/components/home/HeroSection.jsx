import { ArrowDownRight, ArrowRight, MapPin } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'

export function HeroSection({ brand, hero, channels, lang }) {
  const prefersReducedMotion = useReducedMotion()
  const githubChannel = channels.find((c) => c.id === 'github')
  const linkedinChannel = channels.find((c) => c.id === 'linkedin')

  const motionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: 'easeOut' },
      }

  return (
    <section id="inicio" className="scroll-mt-20 pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div {...motionProps} className="lg:col-span-8">
            <div className="mb-5 flex items-center gap-3">
              <span aria-hidden="true" className="bg-brand h-px w-7" />
              <span className="text-brand font-mono text-xs font-medium tracking-[0.18em] uppercase">
                {hero.eyebrow}
              </span>
            </div>

            <h1 className="text-ink text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              {hero.name}
            </h1>

            <p className="text-ink/90 mt-6 max-w-2xl text-lg leading-relaxed font-normal sm:text-xl">{hero.lead}</p>

            <p className="text-muted mt-3 max-w-xl text-base leading-relaxed">{hero.supporting}</p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#projetos"
                className="bg-brand text-canvas focus-visible:ring-brand/60 inline-flex h-11 items-center gap-2 rounded-md px-5 text-sm font-medium transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2"
              >
                {hero.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#sobre"
                className="border-line bg-surface text-ink hover:border-brand/50 hover:bg-surface-elevated focus-visible:ring-brand/60 inline-flex h-11 items-center gap-2 rounded-md border px-5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2"
              >
                {hero.secondaryCta}
                <ArrowDownRight className="text-muted h-4 w-4" />
              </a>
            </div>

            <div className="border-line/70 mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t pt-6">
              {githubChannel && (
                <a
                  href={githubChannel.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted hover:text-ink inline-flex items-center gap-2 text-xs font-medium transition-colors"
                >
                  <FaGithub className="h-3.5 w-3.5" />
                  <span>{githubChannel.label}</span>
                </a>
              )}
              {linkedinChannel && (
                <a
                  href={linkedinChannel.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted hover:text-ink inline-flex items-center gap-2 text-xs font-medium transition-colors"
                >
                  <FaLinkedinIn className="h-3.5 w-3.5" />
                  <span>{linkedinChannel.label}</span>
                </a>
              )}
              <span className="text-subtle inline-flex items-center gap-1.5 font-mono text-xs">
                <MapPin className="h-3.5 w-3.5" />
                {brand.location}
              </span>
            </div>
          </motion.div>

          <div className="hidden lg:col-span-4 lg:block" aria-hidden="true">
            <div className="border-line/80 bg-surface relative overflow-hidden rounded-lg border p-6">
              <svg viewBox="0 0 280 220" className="h-auto w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="editorial-grid" width="28" height="28" patternUnits="userSpaceOnUse">
                    <path d="M 28 0 L 0 0 0 28" stroke="currentColor" strokeWidth="0.75" className="text-line/70" />
                  </pattern>
                </defs>
                <rect width="280" height="220" fill="url(#editorial-grid)" />
                <rect
                  x="28"
                  y="28"
                  width="112"
                  height="84"
                  className="stroke-line fill-surface-elevated/80"
                  strokeWidth="1"
                />
                <rect
                  x="112"
                  y="84"
                  width="140"
                  height="108"
                  className="stroke-brand/50 fill-canvas/70"
                  strokeWidth="1"
                />
                <circle cx="112" cy="84" r="3.5" className="fill-brand" />
                <line x1="140" y1="112" x2="224" y2="112" className="stroke-line" strokeWidth="1.5" />
                <line x1="140" y1="128" x2="196" y2="128" className="stroke-subtle/60" strokeWidth="1.5" />
                <line x1="140" y1="156" x2="210" y2="156" className="stroke-brand/60" strokeWidth="1.5" />
              </svg>

              <div className="border-line/80 mt-5 flex items-center justify-between border-t pt-4">
                <div className="flex items-center gap-2">
                  <span className="bg-brand h-2 w-2 rounded-full" />
                  <span className="text-muted text-xs">{brand.status}</span>
                </div>
                <span className="text-subtle font-mono text-[11px]">{lang === 'pt' ? 'PT-BR' : 'EN'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
