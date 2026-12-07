import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useMotionValue, useScroll, useTransform } from 'motion/react'
import { Eyebrow, Reveal } from '@/components/home/shared'
import { reasons } from './data'

function ReasonIcon({ kind }: { kind: 'check' | 'lens' }) {
  return (
    <span className="grid size-[58px] shrink-0 place-items-center rounded-lg bg-ink text-white transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
      <svg viewBox="0 0 32 32" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden>
        {kind === 'check' ? (
          <>
            <path d="M16 3 29 16 16 29 3 16Z" />
            <path d="m10.5 16 4 4 7-8" strokeLinecap="round" />
          </>
        ) : (
          <>
            <rect x="5" y="5" width="22" height="22" rx="7" />
            <rect x="11" y="11" width="10" height="10" rx="3" />
            <path d="M16 5v3M16 24v3" strokeLinecap="round" />
          </>
        )}
      </svg>
    </span>
  )
}

const pills = [
  { label: 'USA', className: 'left-[9%] top-[50%]', delay: 0.5 },
  { label: 'INDIA', className: 'left-[48%] top-[60%]', delay: 0.65 },
  { label: 'UAE', className: 'left-[30%] top-[83%]', delay: 0.8 },
]

/** 68,000+ card: blue wash, the brand wireframe drifting on scroll, location pills and a counting total. */
function WhyCard() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const shapeY = useTransform(scrollYProgress, [0, 1], [50, -40])
  const shapeRotate = useTransform(scrollYProgress, [0, 1], [-14, -4])
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const count = useMotionValue(0)
  const shown = useTransform(count, (v) => `${Math.round(v).toLocaleString('en-US')}+`)

  useEffect(() => {
    if (!inView) return
    const controls = animate(count, 68000, { duration: 1.8, ease: [0.16, 1, 0.3, 1] })
    return () => controls.stop()
  }, [inView, count])

  return (
    <div
      ref={ref}
      className="relative aspect-[603/553] w-full overflow-hidden rounded-[28px] bg-[radial-gradient(ellipse_90%_80%_at_0%_100%,#aab8e3_0%,#cbd4ee_40%,transparent_75%),linear-gradient(to_bottom_right,#e9edf8,#f7f8fc_55%,#eef1f9)]"
    >
      <motion.img
        style={{ y: shapeY, rotate: shapeRotate }}
        src="/solutions/wireframe.png"
        alt=""
        className="pointer-events-none absolute -bottom-[26%] -left-[40%] w-[112%] max-w-none mix-blend-multiply"
      />

      <div className="absolute top-[11%] right-[7%] flex flex-col items-end gap-3">
        <motion.p className="text-5xl font-medium tracking-tight text-[#2c3f86] sm:text-[64px]">{shown}</motion.p>
        <Pill label="Total Global Users" delay={0.3} />
      </div>

      {pills.map((p) => (
        <div key={p.label} className={`absolute ${p.className}`}>
          <Pill label={p.label} delay={p.delay} float />
        </div>
      ))}

      <p className="absolute right-[7%] bottom-[7%] text-right text-5xl leading-[0.95] font-bold tracking-tight text-[#3355b8]/25 sm:text-[80px]">
        WHY
        <br />
        US
      </p>
    </div>
  )
}

function Pill({ label, delay, float }: { label: string; delay: number; float?: boolean }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 12, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, type: 'spring', stiffness: 300, damping: 22 }}
      className="block"
    >
      <motion.span
        animate={float ? { y: [0, -5, 0] } : undefined}
        transition={float ? { duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay } : undefined}
        className="flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-ink shadow-[0_6px_16px_-6px_rgb(12_12_15/0.25)] sm:text-base"
      >
        <span className="size-2 rounded-full bg-brand" />
        {label}
      </motion.span>
    </motion.span>
  )
}

export function WhyUs() {
  return (
    <section className="bg-white px-4 pb-24 sm:px-6 sm:pb-32">
      <div className="mx-auto grid max-w-[1312px] items-center gap-14 lg:grid-cols-[603px_1fr] lg:gap-20">
        <Reveal y={40}>
          <WhyCard />
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow className="text-ink">Why choose us</Eyebrow>
            <h2 className="mt-3 text-3xl leading-[1.3] font-medium tracking-tight text-ink sm:text-[40px]">
              What Makes SRVPL
              <br />
              Different
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-x-10 gap-y-14 sm:mt-24 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.08} className="group">
                <div className="flex items-center gap-5">
                  <ReasonIcon kind={r.icon} />
                  <h3 className="max-w-[160px] text-[22px] leading-tight font-medium tracking-tight text-ink">{r.title}</h3>
                </div>
                <p className="mt-9 max-w-[270px] text-[15px] leading-snug text-ink/70">{r.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
