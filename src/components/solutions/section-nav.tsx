import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'
import { scrollToTarget } from '@/lib/smooth-scroll'
import { sectionNav } from './data'

/** Sticky 01–07 bar under the engines; highlights the section in view and jumps to it on click. */
export function SectionNav() {
  const [active, setActive] = useState(sectionNav[0].id)

  useEffect(() => {
    const els = sectionNav.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el)
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActive(hit.target.id)
      },
      // a section counts once it crosses a band just under the bar
      { rootMargin: '-120px 0px -60% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <nav
      aria-label="Solutions"
      className="sticky top-0 z-40 border-y border-ink/10 bg-[#f7f8fb]/90 px-4 backdrop-blur-md sm:px-6"
    >
      <ul className="no-scrollbar mx-auto flex max-w-[1312px] gap-10 overflow-x-auto lg:justify-between lg:gap-4">
        {sectionNav.map((s, i) => (
          <li key={s.id} className="relative shrink-0">
            <a
              href={`#${s.id}`}
              onClick={(e) => {
                e.preventDefault()
                const el = document.getElementById(s.id)
                if (el) scrollToTarget(el)
              }}
              className={cn(
                'block py-7 text-[15px] font-medium transition-colors',
                active === s.id ? 'text-brand' : 'text-ink hover:text-brand',
              )}
            >
              <span className="block text-xs font-normal">{String(i + 1).padStart(2, '0')}</span>
              <span className="mt-2 block">{s.label}</span>
            </a>
            {active === s.id && (
              <motion.span
                layoutId="solutions-nav-bar"
                className="absolute inset-x-0 bottom-0 h-0.5 bg-brand"
                transition={{ type: 'spring', stiffness: 420, damping: 38 }}
              />
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
