import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { Menu } from 'lucide-react'
import { Eyebrow, Reveal } from '@/components/home/shared'
import { engines } from './data'

const n = engines.length

/**
 * "One Launchpad. Three Engines." — on desktop the section pins while you scroll and the engine cards
 * are dealt one at a time: each new card slides up and fully covers the last, which tucks back behind it.
 * Phones get the three cards as a plain list.
 */
export function Engines() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const shapesY = useTransform(scrollYProgress, [0, 1], [60, -60])

  return (
    <section
      ref={ref}
      id="engines"
      className="relative overflow-x-clip bg-gradient-to-br from-white via-slate-50 to-[#e4e8f5] px-4 py-20 sm:px-6 lg:h-[260vh] lg:py-0"
    >
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center">
        <div className="bg-grid-light pointer-events-none absolute top-0 left-0 h-80 w-96 [mask-image:radial-gradient(circle_at_top_left,black,transparent_70%)]" />
        <motion.img
          style={{ y: shapesY }}
          src="/solutions/wireframe.png"
          alt=""
          className="pointer-events-none absolute right-[-150px] bottom-[6%] hidden w-[560px] opacity-90 mix-blend-multiply lg:block"
        />

        <div className="relative mx-auto grid w-full max-w-[1312px] gap-12 lg:grid-cols-[1fr_643px] lg:items-center lg:gap-16">
          <Reveal>
            <Eyebrow className="text-ink">Solutions</Eyebrow>
            <h2 className="mt-4 text-3xl leading-[1.3] font-medium tracking-tight text-ink sm:text-[40px]">
              One Launchpad.
              <br />
              Three Engines.
            </h2>
            <p className="mt-8 max-w-[440px] text-[17px] leading-snug text-ink/70">
              From establishing market presence to enabling commerce and accelerating demand, our integrated approach
              connects every stage of brand growth.
            </p>
            {/* progress dots for the three engines */}
            <div className="mt-10 hidden gap-2 lg:flex">
              {engines.map((e, i) => (
                <Dot key={e.no} index={i} progress={scrollYProgress} />
              ))}
            </div>
          </Reveal>

          {/* phones: plain list */}
          <div className="space-y-6 lg:hidden">
            {engines.map((e) => (
              <Card key={e.no} engine={e} />
            ))}
          </div>

          {/* desktop: one card at a time, stacked in place */}
          <div className="relative hidden h-[400px] lg:block">
            {engines.map((e, i) => (
              <StackedCard key={e.no} engine={e} index={i} progress={scrollYProgress} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Scroll window (0–1) in which card `i` slides in; card 0 is already in place. */
const enterRange = (i: number): [number, number] => {
  const seg = 1 / n
  return [seg * (i - 1) + seg * 0.45, seg * i + seg * 0.2]
}

function StackedCard({
  engine,
  index,
  progress,
}: {
  engine: (typeof engines)[number]
  index: number
  progress: MotionValue<number>
}) {
  const [inStart, inEnd] = index === 0 ? [0, 0] : enterRange(index)
  const y = useTransform(progress, [inStart, inEnd], [index === 0 ? '0vh' : '100vh', '0vh'])

  // Tuck back each time a later card arrives: up a little, smaller, dimmer. The last card never tucks.
  const later = engines.slice(index + 1).map((_, k) => enterRange(index + 1 + k))
  const stops = later.length ? later.flat() : [0, 1]
  const steps = (per: number, base = 0) => (later.length ? later.flatMap((_, k) => [base + k * per, base + (k + 1) * per]) : [base, base])
  const tuckY = useTransform(progress, stops, steps(-26))
  const scale = useTransform(progress, stops, steps(-0.05, 1))
  const dim = useTransform(progress, stops, steps(0.25))

  return (
    <motion.div style={{ y, zIndex: index + 1 }} className="absolute inset-x-0 top-0">
      <motion.div style={{ y: tuckY, scale }} className="relative origin-top">
        <Card engine={engine} />
        <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 rounded-2xl bg-ink" />
      </motion.div>
    </motion.div>
  )
}

function Dot({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const [s, e] = index === 0 ? [0, 0.0001] : enterRange(index)
  const width = useTransform(progress, [s, e], [8, 32])
  const opacity = useTransform(progress, [s, e], [0.25, 1])
  return <motion.span style={{ width, opacity }} className="h-2 rounded-full bg-brand" />
}

function Card({ engine }: { engine: (typeof engines)[number] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_30px_60px_-20px_rgb(12_12_15/0.25)]">
      <div className="flex items-center justify-between bg-[#17171a] px-5 py-5">
        <span className="text-lg font-semibold tracking-tight text-brand [text-shadow:0_0_12px_rgb(91_123_224/0.8)]">
          ENGINE {engine.no}
        </span>
        <Menu className="size-5 text-white/80" />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-medium text-ink">{engine.title}</h3>
        <p className="mt-1 text-[15px] leading-snug text-ink/70">{engine.body}</p>
        <div className="mt-5 overflow-hidden rounded-lg">
          <img src={engine.image} alt="" className="aspect-[603/156] w-full object-cover" />
        </div>
      </div>
    </div>
  )
}
