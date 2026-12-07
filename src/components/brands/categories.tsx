import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Eyebrow, Reveal } from '@/components/home/shared'
import { cn } from '@/lib/utils'
import { categories } from './data'

const EASE = [0.22, 1, 0.36, 1] as const

/** Category list on the left; the panel on the right swaps in that category's tags and brand logos. */
export function BrandCategories() {
  const [active, setActive] = useState(0)
  const cat = categories[active]

  return (
    <section id="brand-categories" className="relative overflow-hidden bg-white px-4 pt-10 pb-24 sm:px-6 sm:pb-28">
      {/* continues the blue glow from the section above so there is no seam */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_820px_420px_at_100%_0%,rgb(51_85_184/0.26),transparent_70%),radial-gradient(ellipse_600px_400px_at_0%_55%,rgb(51_85_184/0.12),transparent_70%)]" />
      {/* lower half of the wireframe that starts in the section above */}
      <img
        src="/solutions/wireframe.png"
        alt=""
        className="pointer-events-none absolute top-[-184px] left-[-60px] hidden h-[364px] w-[560px] opacity-70 mix-blend-multiply lg:block"
      />

      <div className="relative mx-auto max-w-[1312px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <Eyebrow className="text-ink">Built from the ground up</Eyebrow>
            <h2 className="mt-3 text-3xl leading-[1.3] font-medium tracking-tight text-ink/85 sm:text-[40px]">
              Global Brands.
              <br />
              Diverse Categories. One Platform.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[450px] text-sm leading-snug text-ink/60 lg:mb-3">
              Brands created from our own ideas, category understanding, and consumer insight — developed through our
              platform from concept to market.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-[298px_1fr] lg:gap-0">
          <nav aria-label="Brand categories" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:gap-0 lg:px-0 lg:pt-16">
            {categories.map((c, i) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                aria-pressed={active === i}
                className={cn(
                  'relative shrink-0 rounded-md border border-dashed border-ink/20 px-3 py-2 text-left text-[15px] transition-[color,padding] duration-[400ms] ease-[cubic-bezier(.65,0,.35,1)]',
                  'lg:rounded-none lg:border-0 lg:px-2 lg:py-3',
                  active === i ? 'bg-white font-semibold text-ink lg:bg-transparent lg:pl-4' : 'text-ink/80 hover:text-ink',
                )}
              >
                {'// '}
                {c.label}
                {active === i && (
                  <motion.span
                    layoutId="brand-category-bar"
                    className="absolute inset-y-0 right-0 hidden w-1.5 bg-brand lg:block"
                    transition={{ type: 'spring', stiffness: 420, damping: 38 }}
                  />
                )}
              </button>
            ))}
          </nav>

          <Reveal y={30}>
            <div className="min-h-[400px] rounded-2xl border border-ink/10 bg-white/90 p-6 backdrop-blur-sm sm:p-8">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <h3 className="text-2xl tracking-tight text-ink">{cat.title}</h3>
                  <p className="mt-4 max-w-[920px] text-[15px] leading-relaxed text-ink">{cat.body}</p>

                  <ul className="mt-5 flex flex-wrap gap-3">
                    {cat.tags.map((t, k) => (
                      <motion.li
                        key={t}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.05 + k * 0.04, duration: 0.3 }}
                        className="rounded-md border border-ink/25 px-2 py-1.5 text-[15px] text-ink"
                      >
                        {t}
                      </motion.li>
                    ))}
                  </ul>

                  <p className="mt-8 text-[15px] uppercase text-ink">Brands</p>
                  <ul className="mt-3 grid max-w-[870px] grid-cols-2 overflow-hidden rounded-lg border border-dashed border-ink/20 sm:grid-cols-3 lg:grid-cols-6">
                    {cat.brands.map((b, k) => (
                      <motion.li
                        key={`${b.name}-${k}`}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + k * 0.035, duration: 0.4, ease: EASE }}
                        title={b.name}
                        className="group grid h-[62px] place-items-center border-r border-b border-dashed border-ink/20 bg-white"
                      >
                        <img
                          src={b.src}
                          alt={b.name}
                          className="h-full max-w-[90%] object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-110"
                        />
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
