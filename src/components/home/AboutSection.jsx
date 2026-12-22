import { motion, useReducedMotion } from 'motion/react'

export function AboutSection({ about }) {
  const prefersReducedMotion = useReducedMotion()

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.25 },
        transition: { duration: 0.45, ease: 'easeOut' },
      }

  return (
    <section id="sobre" className="border-line/70 scroll-mt-20 border-t py-20 sm:py-24 lg:py-28">
      <motion.div {...revealProps} className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-subtle font-mono text-xs tracking-[0.16em] uppercase">{about.eyebrow}</p>

        <div className="mt-4 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="text-ink text-3xl font-semibold tracking-tight sm:text-4xl">{about.heading}</h2>
            <p className="text-muted mt-6 max-w-2xl text-base leading-relaxed sm:text-lg">{about.body}</p>
            <p className="text-subtle mt-4 max-w-2xl text-sm leading-relaxed sm:text-base">{about.secondaryBody}</p>
          </div>

          <div className="lg:col-span-5">
            <div className="border-line/80 bg-surface rounded-lg border p-6">
              <h3 className="text-subtle font-mono text-xs font-medium tracking-[0.14em] uppercase">
                {about.focusTitle}
              </h3>

              <div className="divide-line/70 mt-5 divide-y">
                {about.groups.map((group) => (
                  <div key={group.title} className="py-4 first:pt-0 last:pb-0">
                    <p className="text-ink text-sm font-medium">{group.title}</p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="border-line/80 bg-surface-elevated text-muted rounded border px-2.5 py-1 text-xs"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
