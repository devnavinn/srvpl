import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { Reveal } from '@/components/home/shared'
import { cn } from '@/lib/utils'
import { SectionHead, SlashTags, TextLink } from './shared'
import { d2cTags, marketEntryServices, marketplaceLogos, marketplaceServices, quickCommerceIcons, quickCommerceTags } from './data'

const ease = [0.16, 1, 0.3, 1] as const

/** 01 — world map with the India / Middle East corridor, plus a grid of entry services. */
export function MarketEntry() {
  return (
    <section id="market-entry" className="relative overflow-hidden bg-gradient-to-br from-white via-slate-50 to-[#e8ecf7] px-4 py-24 sm:px-6 sm:py-32">
      <div className="bg-grid-light pointer-events-none absolute right-0 bottom-0 h-80 w-96 [mask-image:radial-gradient(circle_at_bottom_right,black,transparent_70%)]" />
      <div className="relative mx-auto max-w-[1312px]">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHead no="01" eyebrow="Market Entry">
              Launch in India or the Middle East,{'\n'}Runway Ready.
            </SectionHead>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-[530px] text-[15px] leading-relaxed text-ink">
                Market entry is a launch sequence—regulatory compliance, pricing strategy, distribution networks, and
                channel selection—all engineered to work together from day one. We've run this sequence before, and we
                bring that experience to every new launch.
              </p>
              <TextLink className="mt-8">Plan Your Market Entry</TextLink>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="relative overflow-hidden rounded-2xl bg-[#f6f6f6]">
              <img src="/solutions/world-map.png" alt="Map highlighting the Middle East and India" className="w-full" />
              {/* pulses on the two launch markets */}
              {[
                { left: '62%', top: '35%' },
                { left: '68%', top: '34%' },
              ].map((p, i) => (
                <span key={i} className="absolute size-3 -translate-1/2" style={p}>
                  <span className="absolute inset-0 animate-ping rounded-full bg-brand/50" style={{ animationDelay: `${i * 0.6}s` }} />
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <ul className="mt-16 grid grid-cols-2 overflow-hidden rounded-xl border border-ink/10 bg-[#f4f4f5] sm:grid-cols-3 lg:grid-cols-5">
          {marketEntryServices.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.li
                key={`${s.label}-${i}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: (i % 5) * 0.06 + Math.floor(i / 5) * 0.12, duration: 0.6, ease }}
                className="group flex flex-col items-center gap-3 border-r border-b border-ink/10 px-3 py-4 text-center transition-colors hover:bg-white"
              >
                <span className="grid size-10 place-items-center rounded-lg bg-ink text-white transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-rotate-6">
                  <Icon className="size-5" strokeWidth={1.8} />
                </span>
                <span className="text-[13px] font-medium text-ink">{s.label}</span>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/** 02 — dark; the service list drives the photo on the right (auto-advances, hover to pick). */
export function MarketplaceGrowth() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setActive((a) => (a + 1) % marketplaceServices.length), 3500)
    return () => clearInterval(t)
  }, [paused])

  return (
    <section id="marketplace-growth" className="bg-[#111112] px-4 py-24 text-white sm:px-6 sm:py-28">
      <div className="mx-auto max-w-[1312px]">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead no="02" eyebrow="Marketplace Growth" dark>
              Scale Across Every Major{'\n'}Marketplace.
            </SectionHead>

            <ul className="mt-14 max-w-[424px]" onMouseLeave={() => setPaused(false)}>
              {marketplaceServices.map((s, i) => (
                <li key={s.label} className="border-b border-dashed border-brand/40 last:border-b-0">
                  <button
                    type="button"
                    onMouseEnter={() => {
                      setPaused(true)
                      setActive(i)
                    }}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={cn(
                      'relative flex w-full items-center justify-between py-4 text-left text-[15px] transition-[color,padding] duration-[400ms] ease-[cubic-bezier(.65,0,.35,1)]',
                      active === i ? 'pl-2 font-medium text-white' : 'text-white/60 hover:text-white',
                    )}
                  >
                    {s.label}
                    <span className={active === i ? 'text-brand-light' : ''}>{String(i + 1).padStart(2, '0')}</span>
                    {active === i && !paused && (
                      <motion.span
                        key={`bar-${i}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 3.5, ease: 'linear' }}
                        className="absolute bottom-[-1px] left-0 h-px w-full origin-left bg-brand-light"
                      />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:pt-[88px]">
            <Reveal>
              <p className="max-w-[500px] text-[15px] leading-relaxed text-white/90">
                From account setup to advertising to inventory forecasting, we run marketplace operations as a growth
                engine, built to keep accelerating.
              </p>
              <TextLink className="mt-8">Scale Your Marketplace Presence</TextLink>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="relative mt-8 aspect-[540/332] overflow-hidden rounded-2xl bg-white/5">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={active}
                    src={marketplaceServices[active].image}
                    alt={marketplaceServices[active].label}
                    initial={{ opacity: 0, scale: 1.08, clipPath: 'inset(0 0 100% 0)' }}
                    animate={{ opacity: 1, scale: 1, clipPath: 'inset(0 0 0% 0)' }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease }}
                    className="absolute inset-0 size-full object-cover"
                  />
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>

        <ul className="mt-16 grid grid-cols-2 overflow-hidden rounded-xl border border-dashed border-white/25 sm:grid-cols-3 lg:grid-cols-5">
          {marketplaceLogos.map((l, i) => (
            <motion.li
              key={l.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.07, duration: 0.6, ease }}
              className="grid h-28 place-items-center border-r border-b border-dashed border-white/25 bg-[#232325] transition-colors hover:bg-[#2c2c30]"
            >
              <img src={l.src} alt={l.name} className="max-h-10 w-auto max-w-[120px] object-contain" />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** 03 — quick commerce: icon strip and tags. */
export function QuickCommerce() {
  return (
    <section id="quick-commerce" className="bg-gradient-to-br from-[#eef1f8] via-white to-white px-4 pt-24 sm:px-6 sm:pt-32">
      <div className="mx-auto grid max-w-[1312px] gap-12 border-b border-dashed border-ink/20 pb-24 lg:grid-cols-2">
        <div>
          <SectionHead no="03" eyebrow="Quick Commerce">
            Lead the 10-Minute Delivery Race
          </SectionHead>
          <ul className="mt-12 inline-grid grid-cols-6 overflow-hidden rounded-lg border border-ink/10 bg-white">
            {quickCommerceIcons.map((q, i) => {
              const Icon = q.icon
              return (
                <motion.li
                  key={q.label}
                  title={q.label}
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.07, type: 'spring', stiffness: 380, damping: 20 }}
                  className="group grid h-12 w-[52px] place-items-center border-r border-ink/10 last:border-r-0 sm:w-[82px]"
                >
                  <Icon className="size-5 text-ink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110" strokeWidth={1.6} />
                </motion.li>
              )
            })}
          </ul>
        </div>
        <div className="lg:pt-8">
          <Reveal>
            <p className="max-w-[530px] text-sm leading-relaxed text-ink">
              From dark-store assortment to real-time inventory sync, we power your presence across every major
              quick-commerce platform, matched to the pace the category demands. Platforms: Blinkit, Instamart, Zepto,
              BigBasket, Noon Minutes
            </p>
            <TextLink className="mt-6">Get Quick Commerce Ready</TextLink>
          </Reveal>
          <SlashTags tags={quickCommerceTags} className="mt-12" />
        </div>
      </div>
    </section>
  )
}

/** 04 — D2C: copy and a parallax photo. */
export function D2CCommerce() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [-30, 30])

  return (
    <section id="d2c-commerce" className="bg-gradient-to-b from-white to-white px-4 py-24 sm:px-6 sm:py-28">
      <div className="mx-auto grid max-w-[1312px] gap-12 lg:grid-cols-2 lg:items-start">
        <div>
          <SectionHead no="04" eyebrow="D2C Commerce">
            Own the Full Customer{'\n'}Relationship.
          </SectionHead>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-[530px] text-sm leading-relaxed text-ink">
              We build and run D2C storefronts engineered for conversion — from headless commerce architecture to
              subscription models to loyalty programs — so you own the data, the margin, and the relationship.
            </p>
          </Reveal>
          <SlashTags tags={d2cTags} className="mt-8 max-w-[480px]" />
          <Reveal delay={0.2}>
            <TextLink className="mt-10">Build Your D2C Engine</TextLink>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <div ref={ref} className="overflow-hidden rounded-2xl">
            <motion.img style={{ y, scale: 1.12 }} src="/solutions/d2c.png" alt="Team planning a D2C storefront" className="aspect-[540/423] w-full object-cover" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
