import { PageHero } from '@/components/shared/page-hero'
import { Engines } from '@/components/solutions/engines'
import { SectionNav } from '@/components/solutions/section-nav'
import { D2CCommerce, MarketEntry, MarketplaceGrowth, QuickCommerce } from '@/components/solutions/commerce'
import { BrandIncubation, DigitalGrowth, Ecosystem, Omnichannel } from '@/components/solutions/growth'
import { WhyUs } from '@/components/about/why-us'
import { CallToAction, Footer } from '@/components/home/insights'

export function SolutionsPage() {
  return (
    <>
      <PageHero
        label="Solutions"
        next="engines"
        introPosition="top"
        lines={[
          { text: 'Solutions', className: 'text-brand' },
          { text: 'That Move Brands', className: 'text-white' },
          { text: 'Forward.', className: 'text-brand' },
        ]}
        intro="Whether you're entering a market, scaling a marketplace, or building a brand from scratch, our solutions are built around momentum — not service categories."
      />
      <Engines />
      {/* the 01–07 bar stays pinned only while these seven sections scroll past */}
      <div>
        <SectionNav />
        <MarketEntry />
        <MarketplaceGrowth />
        <QuickCommerce />
        <D2CCommerce />
        <Omnichannel />
        <BrandIncubation />
        <DigitalGrowth />
      </div>
      <Ecosystem />
      <div className="pt-24 sm:pt-28">
        <WhyUs />
      </div>
      <CallToAction />
      <Footer />
    </>
  )
}
