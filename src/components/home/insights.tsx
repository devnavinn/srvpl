import { ArrowRight } from 'lucide-react'
import { ArrowButton, Reveal } from './shared'
import { onLinkClick } from '@/lib/router'
import { articles } from '@/components/insights/data'
import { ArticleRail } from '@/components/insights/card'

export function Insights() {
  return (
    <ArticleRail
      id="insights"
      eyebrow="Insights"
      title="Latest Industry Insights"
      posts={articles}
      className="py-24 sm:py-32"
      action={
        <a
          href="/insights"
          onClick={onLinkClick}
          className="group flex items-center gap-3 self-start border border-ink/15 py-1 pr-1 pl-4 text-[15px] text-ink sm:self-auto"
        >
          See all articles
          <span className="grid size-8 place-items-center bg-ink/10 transition-colors group-hover:bg-ink group-hover:text-white">
            <ArrowRight className="size-4" />
          </span>
        </a>
      }
    />
  )
}

export function CallToAction() {
  return (
    <section className="relative overflow-hidden bg-neutral-200/70 px-4 py-24 text-center sm:py-28">
      <div className="bg-grid-light pointer-events-none absolute top-0 left-0 h-56 w-64 [mask-image:radial-gradient(circle_at_top_left,black,transparent_70%)]" />
      <div className="bg-grid-light pointer-events-none absolute right-0 bottom-0 h-44 w-64 [mask-image:radial-gradient(circle_at_bottom_right,black,transparent_70%)]" />
      <Reveal className="relative">
        <h2 className="text-3xl font-medium tracking-tight text-ink/85 sm:text-[40px]">Ready to Grow Your Business in India?</h2>
        <p className="mx-auto mt-5 max-w-2xl text-sm text-ink/55">
          Whether you&apos;re entering the Indian market or expanding your existing operations, SRVPL provides the
          expertise, infrastructure, and execution needed to accelerate growth.
        </p>
        <ArrowButton variant="light" className="mt-6">
          Let&apos;s Build Together
        </ArrowButton>
      </Reveal>
    </section>
  )
}

const menuLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Industries', href: '/industries' },
  { label: 'Our Brands', href: '/brands' },
  { label: 'Insights', href: '/insights' },
  { label: 'Careers', href: '/careers' },
]

const socialLinks = [
  { label: 'Facebook', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'X.com', href: '#' },
]

export function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-black text-white">
      {/* brand wireframes, dimmed to sit quietly on the black */}
      <img
        src="/solutions/wireframe.png"
        alt=""
        className="pointer-events-none absolute top-[48px] right-[-150px] hidden w-[250px] rotate-[8deg] brightness-[0.38] saturate-150 lg:block"
      />
      <img
        src="/solutions/wireframe.png"
        alt=""
        className="pointer-events-none absolute top-[150px] right-[-140px] hidden w-[390px] brightness-[0.38] saturate-150 lg:block"
      />

      <div className="relative mx-auto grid max-w-[1312px] gap-14 px-4 pt-16 pb-10 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-0">
        <Reveal>
          <h2 className="text-4xl leading-[1.1] font-medium tracking-tighter uppercase sm:text-[52px]">
            Let&apos;s build up
            <br />
            smarter growth?
          </h2>
          <ArrowButton variant="light" className="mt-8">
            Let&apos;s Build Together
          </ArrowButton>
        </Reveal>

        <div className="grid grid-cols-2 gap-x-10 gap-y-10 text-[15px] sm:grid-cols-[290px_221px_auto] sm:gap-x-0 lg:pr-10">
          <div>
            <p className="uppercase">Location</p>
            <p className="mt-3 text-white/70">Kolkata, West Bengal, India.</p>
          </div>
          <div>
            <p className="uppercase">Phone</p>
            <a href="tel:+15551234567" className="mt-3 block text-white/70 hover:text-white">
              +1 (555) 123-4567
            </a>
          </div>
          <div>
            <p className="uppercase">Email</p>
            <a href="mailto:hello@informix.com" className="mt-3 block text-white/70 hover:text-white">
              hello@informix.com
            </a>
          </div>
          <div>
            <p className="uppercase">Menu</p>
            <ul className="mt-3 space-y-3 text-sm text-white/70">
              {menuLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} onClick={onLinkClick} className="transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="uppercase">Social</p>
            <ul className="mt-4 space-y-5 text-white/70">
              {socialLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/20">
        <div className="mx-auto flex max-w-[1312px] flex-col gap-3 px-4 py-5 text-sm text-white/75 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-0">
          <p>Copy right {new Date().getFullYear()}@ SRVPL, All Rights Reserved</p>
          <div className="flex gap-2">
            <a href="#" className="underline underline-offset-2 hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="underline underline-offset-2 hover:text-white">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
