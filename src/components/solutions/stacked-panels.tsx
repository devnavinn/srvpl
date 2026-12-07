import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'motion/react'
import { cn } from '@/lib/utils'
import { scrollToTarget } from '@/lib/smooth-scroll'

/** Sticky top of the first panel (px); each next panel sticks STEP px lower so the edges peek out. */
const TOP = 150
const STEP = 14
const GAP = 32

type Geometry = { stackTop: number; panelH: number }

/**
 * Services stack modelled on bungea.webflow.io: a sticky numbered nav on the left and full-size panels
 * on the right that pin one after another. As the next panel slides over, the one beneath shrinks
 * towards its top edge and darkens, so the stack reads as a deck of cards being dealt.
 */
export function StackedPanels<T>({
  items,
  navLabel,
  renderPanel,
  theme = 'light',
  panelClassName,
  navClassName,
  gridClassName,
  ariaLabel,
}: {
  items: T[]
  navLabel: (item: T, i: number) => ReactNode
  renderPanel: (item: T, i: number, active: boolean) => ReactNode
  theme?: 'light' | 'dark'
  panelClassName?: string
  /** Extra classes for the nav column (e.g. a card background). */
  navClassName?: string
  /** Overrides the nav/panel column layout. */
  gridClassName?: string
  ariaLabel: string
}) {
  const stack = useRef<HTMLDivElement>(null)
  const panels = useRef<(HTMLElement | null)[]>([])
  const [geo, setGeo] = useState<Geometry>({ stackTop: 0, panelH: 600 })
  const [active, setActive] = useState(0)
  const { scrollY } = useScroll()

  // Measure where the stack sits in the document and how tall a panel is; re-measure on resize.
  useLayoutEffect(() => {
    const el = stack.current
    if (!el) return
    const measure = () => {
      const first = panels.current[0]
      setGeo({
        stackTop: el.getBoundingClientRect().top + window.scrollY,
        panelH: first?.offsetHeight ?? 600,
      })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    ro.observe(document.body)
    return () => ro.disconnect()
  }, [])

  // A panel is current once the next one has not yet covered half of it.
  useMotionValueEvent(scrollY, 'change', (y) => {
    let next = 0
    for (let i = 1; i < items.length; i++) {
      if (y >= coverStart(geo, i - 1) + geo.panelH / 2) next = i
    }
    setActive((a) => (a === next ? a : next))
  })

  const goTo = (i: number) => {
    const target = geo.stackTop + i * (geo.panelH + GAP) - (TOP + i * STEP)
    scrollToTarget(Math.max(0, target))
  }

  const dark = theme === 'dark'

  return (
    <div className={cn('grid items-start gap-8 lg:grid-cols-[minmax(260px,300px)_1fr] lg:gap-0', gridClassName)}>
      <nav
        aria-label={ariaLabel}
        className={cn(
          'no-scrollbar sticky top-[96px] z-30 -mx-4 flex gap-2 overflow-x-auto px-4 py-3 lg:top-[150px] lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:py-0',
          dark ? 'bg-[#f0f0f0] lg:bg-transparent' : 'bg-white lg:bg-transparent',
          navClassName,
        )}
      >
        {items.map((item, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-current={active === i ? 'true' : undefined}
            className={cn(
              'relative shrink-0 text-left transition-[color,padding] duration-[400ms] ease-[cubic-bezier(.65,0,.35,1)]',
              'rounded-md border border-dashed border-ink/20 px-3 py-2 text-sm lg:rounded-none lg:border-0',
              active === i ? 'bg-white text-ink lg:bg-transparent' : 'text-ink/55 hover:text-ink',
            )}
          >
            {navLabel(item, i)}
            {/* Accent bar that slides between items, like bungea's "is-current" state */}
            {active === i && (
              <motion.span
                layoutId={`${ariaLabel}-bar`}
                className="absolute inset-y-1 -right-px hidden w-1 bg-brand lg:block"
                transition={{ type: 'spring', stiffness: 420, damping: 38 }}
              />
            )}
          </button>
        ))}
      </nav>

      <div ref={stack} className="grid" style={{ rowGap: GAP }}>
        {items.map((item, i) => (
          <Panel
            key={i}
            index={i}
            last={i === items.length - 1}
            geo={geo}
            scrollY={scrollY}
            className={panelClassName}
            setRef={(el) => (panels.current[i] = el)}
          >
            {renderPanel(item, i, active === i)}
          </Panel>
        ))}
      </div>
    </div>
  )
}

/** Scroll position at which panel i+1 starts sliding over panel i. */
function coverStart({ stackTop, panelH }: Geometry, i: number) {
  return stackTop + (i + 1) * (panelH + GAP) - (TOP + i * STEP) - panelH
}

function Panel({
  index,
  last,
  geo,
  scrollY,
  className,
  setRef,
  children,
}: {
  index: number
  last: boolean
  geo: Geometry
  scrollY: MotionValue<number>
  className?: string
  setRef: (el: HTMLElement | null) => void
  children: ReactNode
}) {
  const start = coverStart(geo, index)
  const end = start + geo.panelH
  // The last card never gets covered, so it keeps full size.
  const scale = useTransform(scrollY, [start, end], [1, last ? 1 : 0.92], { clamp: true })
  const shade = useTransform(scrollY, [start, end], [0, last ? 0 : 0.55], { clamp: true })

  return (
    <motion.article
      ref={setRef}
      style={{ scale, top: TOP + index * STEP, zIndex: index + 1 }}
      className={cn(
        'sticky origin-top overflow-hidden rounded-2xl shadow-[0_-24px_40px_-16px_rgb(0_0_0/0.35)] will-change-transform',
        className,
      )}
    >
      {children}
      <motion.div style={{ opacity: shade }} className="pointer-events-none absolute inset-0 z-10 bg-ink" aria-hidden />
    </motion.article>
  )
}
