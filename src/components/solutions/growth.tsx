import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { Reveal } from '@/components/home/shared'
import { SectionHead, TextLink } from './shared'
import { StackedPanels } from './stacked-panels'
import { coreOperations, digitalServices, ecosystem, incubationSteps, omnichannelServices, salesChannels } from './data'

const ease = [0.16, 1, 0.3, 1] as const

/** 05 — black, dotted globe behind, channels → unified layer → core operations diagram. */
export function Omnichannel() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const globeRotate = useTransform(scrollYProgress, [0, 1], [-25, 25])

  return (
    <section ref={ref} id="omnichannel-commerce" className="relative overflow-hidden bg-black px-4 py-24 text-white sm:px-6 sm:py-28">
      <motion.img
        style={{ rotate: globeRotate }}
        src="/solutions/globe.png"
        alt=""
        className="pointer-events-none absolute top-24 left-1/2 w-[520px] -translate-x-1/2 opacity-50 [mask-image:radial-gradient(circle,black_40%,transparent_72%)]"
      />
      <div className="relative mx-auto max-w-[1312px]">
        <div className="grid gap-10 lg:grid-cols-2">
          <SectionHead no="05" eyebrow="Omnichannel Commerce" dark>
            One Inventory.{'\n'}Every Channel.
          </SectionHead>
          <Reveal delay={0.1} className="lg:pt-[84px]">
            <p className="max-w-[460px] text-sm leading-relaxed text-white/90">
              Marketplace, D2C, retail, and distributor networks running on a single, unified inventory system — giving
              every channel a live, accurate, connected view.
            </p>
            <TextLink className="mt-8">Build Your D2C Engine</TextLink>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-10 max-w-[1116px] rounded-3xl bg-[#1b1b1c]/95 p-5 backdrop-blur-sm sm:p-10">
            <DiagramRow labelNo="01" label="Sales Channels">
              {salesChannels.map((c, i) => (
                <Node key={c} delay={i * 0.08}>
                  <span className="block text-xs text-white/70">{String(i + 1).padStart(2, '0')}</span>
                  <span className="mt-2 flex items-center gap-1.5">
                    {c} <ArrowDown className="size-3.5" />
                  </span>
                </Node>
              ))}
            </DiagramRow>

            <Connector />

            <motion.div
              initial={{ opacity: 0, scaleX: 0.9 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8, ease }}
              className="relative overflow-hidden rounded-md bg-brand py-4 text-center font-medium"
            >
              Unified Commerce Operating Layer
              {/* a highlight sweeping across the layer to suggest data flowing through it */}
              <motion.span
                animate={{ x: ['-100%', '400%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1 }}
                className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
            </motion.div>
            <p className="mt-3 text-sm uppercase">02 / Unified Operating System</p>

            <Connector />

            <DiagramRow labelNo="03" label="Core Operations">
              {coreOperations.map((c, i) => {
                const Icon = c.icon
                return (
                  <Node key={c.label} delay={0.6 + i * 0.08}>
                    <span className="flex items-center gap-2">
                      <Icon className="size-4" /> {c.label}
                    </span>
                  </Node>
                )
              })}
            </DiagramRow>
          </div>
        </Reveal>

        <ul className="mt-16 grid gap-x-8 sm:grid-cols-2">
          {omnichannelServices.map((s, i) => (
            <motion.li
              key={s}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.06, duration: 0.6, ease }}
              className="group border-t border-white/15 py-4 text-sm transition-[padding] duration-300 hover:pl-2"
            >
              {s}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function DiagramRow({
  children,
  labelNo,
  label,
}: {
  children: ReactNode
  labelNo: string
  label: string
}) {
  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">{children}</div>
      <p className="mt-3 text-sm uppercase">
        {labelNo} / {label}
      </p>
    </div>
  )
}

function Node({ children, delay }: { children: ReactNode; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6, ease }}
      className="rounded-md border border-dashed border-white/25 bg-[#262628] px-4 py-3 text-[15px] transition-colors hover:border-brand-light"
    >
      {children}
    </motion.div>
  )
}

/** Dashed vertical link between diagram rows, with a dot travelling down it. */
function Connector() {
  return (
    <div className="relative mx-auto my-2 h-8 w-px border-l border-dashed border-white/30">
      <motion.span
        animate={{ y: [0, 28], opacity: [0, 1, 0] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-[3px] size-1.5 rounded-full bg-brand-light"
      />
    </div>
  )
}

/** 06 — brand incubation: photo plus an 8-step path that fills as it scrolls in. */
export function BrandIncubation() {
  const path = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: path, offset: ['start 90%', 'start 45%'] })
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="brand-incubation" className="bg-gradient-to-br from-[#eef1f8] via-white to-white px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-[1312px]">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHead no="06" eyebrow="Brand Incubation">
              From Idea to Shelf.{'\n'}Built Together, Start to Finish.
            </SectionHead>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-[540px] text-sm leading-relaxed text-ink">
                We help transform ideas into market-ready brands — bringing together product development, packaging,
                manufacturing, brand identity and go-to-market execution under one connected process.
              </p>
              <TextLink className="mt-8">Start Building Your Brand</TextLink>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <img src="/solutions/incubation.png" alt="Brand launch work on a laptop" className="aspect-[540/332] w-full rounded-2xl object-cover" />
          </Reveal>
        </div>

        <div ref={path} className="relative mt-14">
          {/* dashed base line, then a solid brand line drawn over it on scroll */}
          <div className="absolute top-5 right-8 left-5 hidden border-t border-dashed border-ink/25 lg:block" />
          <motion.div style={{ scaleX: fill }} className="absolute top-5 right-8 left-5 hidden h-px origin-left bg-brand lg:block" />
          <ol className="relative grid grid-cols-2 gap-y-8 sm:grid-cols-4 lg:flex lg:justify-between">
            {incubationSteps.map((s, i) => (
              <motion.li
                key={s}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6, ease }}
                className="group"
              >
                <span className="grid size-10 place-items-center rounded-md bg-[#e6ebfa] text-sm font-medium text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="mt-3 block text-[15px] text-ink">{s}</span>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/** 07 — digital growth: service list + bungea-style stacked cards. */
export function DigitalGrowth() {
  return (
    <section id="digital-growth" className="bg-white px-4 py-24 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-[1312px]">
        <div className="grid gap-10 lg:grid-cols-2">
          <SectionHead no="07" eyebrow="Digital Growth">
            Marketing Engineered{'\n'}for Lift-Off.
          </SectionHead>
          <Reveal delay={0.1} className="lg:pt-[84px]">
            <p className="max-w-[510px] text-sm leading-relaxed text-ink">
              We connect performance marketing, content, SEO, influencer partnerships and lifecycle CRM to commerce data
              — helping brands acquire customers, improve retention and drive measurable growth.
            </p>
            <TextLink className="mt-8">Start Building Your Brand</TextLink>
          </Reveal>
        </div>

        <div className="mt-14">
          <StackedPanels
            ariaLabel="Digital growth services"
            items={digitalServices}
            gridClassName="lg:grid-cols-[400px_1fr] lg:gap-x-16"
            navLabel={(s, i) => (
              <span className="flex items-center justify-between gap-6 lg:border-b lg:border-dashed lg:border-ink/25 lg:py-4">
                <span className="text-sm font-medium">{s.nav}</span>
                <span className="hidden text-sm font-medium lg:inline [[aria-current]_&]:text-brand">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </span>
            )}
            panelClassName="border border-ink/10 bg-[#f4f5fa]"
            renderPanel={(s, i) => (
              <div className="bg-grid-light relative p-5 sm:p-6">
                <span className="absolute top-1 left-1 text-[56px] leading-none font-light text-transparent [-webkit-text-stroke:1px_rgb(91_123_224/0.45)]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="relative pt-6 text-2xl leading-tight font-medium tracking-tight whitespace-pre-line text-ink">{s.title}</h3>
                <p className="relative mt-3 text-sm leading-snug text-ink/80">{s.body}</p>
                <img src={s.image} alt="" className="relative mt-5 h-[200px] w-full rounded-lg object-cover lg:h-[240px]" />
              </div>
            )}
          />
        </div>
      </div>
    </section>
  )
}

/** D2C Commerce ecosystem — platform list on the left, one dark panel per platform dealt on top of each other. */
export function Ecosystem() {
  return (
    <section id="ecosystem" className="bg-[#f0f0f0] px-4 py-24 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-[1312px]">
        <div className="grid gap-10 lg:grid-cols-2">
          <SectionHead eyebrow="D2C Commerce">One Ecosystem. Multiple{'\n'}Platforms. Shared Growth.</SectionHead>
          <Reveal delay={0.1} className="lg:pt-10">
            <p className="max-w-[500px] text-sm leading-relaxed text-ink">
              Explore the diverse platforms and businesses within our ecosystem, spanning digital commerce, lifestyle,
              manufacturing and enterprise solutions.
            </p>
            <TextLink className="mt-8">Build Your D2C Engine</TextLink>
          </Reveal>
        </div>

        <div className="mt-14">
          <StackedPanels
            ariaLabel="Ecosystem platforms"
            theme="dark"
            items={ecosystem}
            navClassName="lg:rounded-l-2xl lg:bg-[#f3f5fb] lg:py-6"
            navLabel={(p) => <span className="block text-base lg:px-5 lg:py-2.5 lg:text-[17px]">{p.name}</span>}
            panelClassName="bg-[radial-gradient(ellipse_at_top_right,#3a2a3a_0%,transparent_45%),radial-gradient(ellipse_at_bottom_right,#2c3a7a_0%,transparent_55%)] bg-[#191a2b] text-white lg:min-h-[390px]"
            renderPanel={(p, _i, active) => <EcosystemPanel platform={p} active={active} />}
          />
        </div>
      </div>
    </section>
  )
}

function EcosystemPanel({ platform: p, active }: { platform: (typeof ecosystem)[number]; active: boolean }) {
  const Icon = p.icon
  return (
    <div className="flex h-full flex-col p-6 sm:p-8">
      <div className="flex items-start justify-between gap-6">
        <h3 className="text-xl leading-snug font-medium whitespace-pre-line sm:text-[22px]">{p.headline}</h3>
        {p.logo ? (
          <img src={p.logo} alt={p.name} className="h-11 w-auto shrink-0 mix-blend-lighten" />
        ) : (
          <span className="flex shrink-0 items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-sm text-white/90">
            <Icon className="size-4 text-brand-light" /> {p.name}
          </span>
        )}
      </div>
      <p className="mt-5 text-sm leading-relaxed text-white/85">{p.body}</p>
      <p className="mt-8 text-lg font-medium">Core capabilities</p>
      <ol className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-6">
        {p.capabilities.map((c, k) => (
          <motion.li
            key={c}
            initial={false}
            animate={{ opacity: active ? 1 : 0.55, y: active ? 0 : 6 }}
            transition={{ delay: active ? 0.05 * k : 0, duration: 0.5, ease }}
            className="text-sm"
          >
            <span className="block">{String(k + 1).padStart(2, '0')}.</span>
            <span className="mt-1 block">{c}</span>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}
