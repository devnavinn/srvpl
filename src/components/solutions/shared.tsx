import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Eyebrow, Reveal } from '@/components/home/shared'
import { onLinkClick } from '@/lib/router'
import { cn } from '@/lib/utils'

/** "01//" number, eyebrow and headline that open every solution section. */
export function SectionHead({
  no,
  eyebrow,
  children,
  dark,
  className,
}: {
  no?: string
  eyebrow: string
  children: ReactNode
  dark?: boolean
  className?: string
}) {
  return (
    <Reveal className={className}>
      {no && <p className={cn('text-[40px] leading-none tracking-tight', dark ? 'text-white' : 'text-ink')}>{no}//</p>}
      <Eyebrow className={cn('mt-5', dark ? 'text-white' : 'text-ink')}>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          'mt-4 text-3xl leading-[1.3] font-medium tracking-tight whitespace-pre-line sm:text-[40px]',
          dark ? 'text-white' : 'text-ink',
        )}
      >
        {children}
      </h2>
    </Reveal>
  )
}

export function TextLink({ children, href = '/contact', className }: { children: ReactNode; href?: string; className?: string }) {
  return (
    <a
      href={href}
      onClick={onLinkClick}
      className={cn('group inline-flex items-center gap-2 text-[15px] text-brand-light hover:text-brand', className)}
    >
      {children}
      <span className="grid size-[18px] place-items-center rounded-full bg-brand text-white transition-transform group-hover:translate-x-1">
        <ArrowRight className="size-3" strokeWidth={2.5} />
      </span>
    </a>
  )
}

/** "// Assortment Strategy" style tags. */
export function SlashTags({ tags, className }: { tags: string[]; className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-x-5 gap-y-4 text-sm font-medium text-ink', className)}>
      {tags.map((t, i) => (
        <motion.li
          key={t}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ delay: 0.05 * i, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {'// '}{t}
        </motion.li>
      ))}
    </ul>
  )
}
