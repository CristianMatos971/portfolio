import { motion, useReducedMotion } from 'motion/react'
import { cx } from '../ui'

export function HomeSection({ id, eyebrow, animate = true, className, children }) {
  const prefersReducedMotion = useReducedMotion()

  const revealProps =
    !animate || prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.45, ease: 'easeOut' },
        }

  const Wrapper = animate ? motion.div : 'div'

  return (
    <section id={id} className={cx('border-line/80 scroll-mt-20 border-t py-12 lg:py-14', className)}>
      <Wrapper {...revealProps} className="mx-auto max-w-6xl px-5 sm:px-8">
        {eyebrow && <p className="text-subtle font-mono text-xs tracking-[0.16em] uppercase">{eyebrow}</p>}
        {children}
      </Wrapper>
    </section>
  )
}
