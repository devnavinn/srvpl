import {
  BarChart3,
  Bot,
  Boxes,
  ClipboardList,
  FileBadge,
  Globe,
  Headset,
  Languages,
  LineChart,
  MapPin,
  Network,
  PackageCheck,
  Search,
  ShieldCheck,
  ShoppingBag,
  Split,
  Tag,
  Tags,
  Target,
  TrendingUp,
  Users,
  type LucideIcon,
} from 'lucide-react'

/** Also feeds the contact form's "interested in" options. */
export const solutionSteps = [
  { title: 'Market Entry', body: 'Simplifying market expansion through strategy and expertise.' },
  { title: 'Marketplace Growth', body: 'Scaling brands across leading e-commerce platforms.' },
  { title: 'Brand Incubation', body: 'Turning innovative ideas into successful brands.' },
  { title: 'Digital Growth', body: 'Accelerating growth through digital marketing.' },
]

export const engines = [
  {
    no: '01',
    title: 'Market Entry & Brand Acceleration',
    body: 'Helping brands establish a strong foundation in new markets through market intelligence, compliance, distribution and go-to-market execution.',
    image: '/solutions/engine-market-entry.png',
  },
  {
    no: '02',
    title: 'Commerce Enablement',
    body: 'Building connected commerce operations across marketplaces, D2C platforms, quick commerce and offline retail.',
    image: '/solutions/engine-commerce.png',
  },
  {
    no: '03',
    title: 'Growth Marketing',
    body: 'Driving demand with performance marketing, content, influencers and CRM — measured against real commerce outcomes.',
    image: '/solutions/engine-growth.png',
  },
]

/** The sticky section bar; ids match the section ids below. */
export const sectionNav = [
  { id: 'market-entry', label: 'Market Entry' },
  { id: 'marketplace-growth', label: 'Marketplace Growth' },
  { id: 'quick-commerce', label: 'Quick Commerce' },
  { id: 'd2c-commerce', label: 'D2C Commerce' },
  { id: 'omnichannel-commerce', label: 'Omnichannel Commerce' },
  { id: 'brand-incubation', label: 'Brand Incubation' },
  { id: 'digital-growth', label: 'Digital Growth' },
]

export const marketEntryServices: { label: string; icon: LucideIcon }[] = [
  { label: 'India Entry Strategy', icon: Globe },
  { label: 'Market Research', icon: Search },
  { label: 'Pricing Strategy', icon: Tag },
  { label: 'Localization', icon: Tags },
  { label: 'Localization', icon: Languages },
  { label: 'Channel Strategy', icon: Split },
  { label: 'Brand & Trademark Registration', icon: FileBadge },
  { label: 'Distribution Network Setup', icon: Network },
  { label: 'Regulatory & Import Compliance', icon: ShieldCheck },
  { label: 'Middle East Entry Strategy', icon: MapPin },
]

export const marketplaceServices = [
  { label: 'Account Setup & Management', image: '/solutions/marketplace-1.png' },
  { label: 'Catalog Creation & Optimization', image: '/solutions/marketplace-2.png' },
  { label: 'A+ Content & Listing Optimization', image: '/solutions/marketplace-3.png' },
  { label: 'Marketplace Advertising', image: '/solutions/marketplace-4.png' },
  { label: 'Promotions & Deals Management', image: '/solutions/marketplace-5.png' },
  { label: 'Performance Analytics', image: '/solutions/marketplace-6.png' },
]

export const marketplaceLogos = [
  { name: 'Amazon', src: '/home/partners/amazon.png' },
  { name: 'Flipkart', src: '/home/partners/flipkart.png' },
  { name: 'AJIO', src: '/home/partners/ajio.png' },
  { name: 'Tata CLiQ', src: '/home/partners/tata-cliq.png' },
  { name: '21genx', src: '/solutions/logo-21genx.png' },
]

export const quickCommerceIcons: { label: string; icon: LucideIcon }[] = [
  { label: 'Assortment Strategy', icon: Users },
  { label: 'Dark-store Coverage', icon: Target },
  { label: 'Listing & Catalog', icon: ShoppingBag },
  { label: 'Promotions', icon: TrendingUp },
  { label: 'Platform Reach', icon: Globe },
  { label: 'Performance Analytics', icon: LineChart },
]

export const quickCommerceTags = [
  'Assortment Strategy',
  'Listing & Catalog Management',
  'Inventory Synchronization',
  'Promotions',
  'Performance Analytics',
]

export const d2cTags = [
  'Shopify & WooCommerce Storefronts',
  'Headless Commerce',
  'Mobile App Commerce',
  'Customer Experience Design',
]

export const salesChannels = ['Marketplaces', 'D2C Website', 'Retail Stores', 'Distributors']

export const coreOperations: { label: string; icon: LucideIcon }[] = [
  { label: 'Inventory', icon: ClipboardList },
  { label: 'Orders', icon: PackageCheck },
  { label: 'Fulfilment', icon: Headset },
  { label: 'Data & Analytics', icon: BarChart3 },
]

export const omnichannelServices = [
  'Unified Inventory Management',
  'Marketplace + Retail + Distributor Sync',
  'Offline Store Enablement',
  'B2B Commerce',
  'Cross-Border Fulfillment',
  'Order Management System (OMS)',
]

export const incubationSteps = [
  'India Entry Strategy',
  'Product Development',
  'Packaging',
  'Manufacturing',
  'Brand Identity',
  'Go-To-Market',
  'Launch',
  'Scale',
]

export const digitalServices = [
  {
    title: 'Performance Marketing\n(Meta, Google, Marketplace Ads)',
    nav: 'Performance Marketing',
    body: 'Our media buying team scales profitable growth across Meta, Google, and beyond—combining creative testing with advanced bidding strategies.',
    image: '/solutions/digital-1.png',
  },
  {
    title: 'SEO & Content',
    nav: 'SEO & Content',
    body: 'Search-led content and technical SEO that compound over time — so customers find your brand before they find a competitor.',
    image: '/solutions/digital-2.png',
  },
  {
    title: 'Influencer & Affiliate Marketing',
    nav: 'Influencer & Affiliate Marketing',
    body: 'Creator and affiliate programmes matched to your category, tracked through to the sale rather than the like.',
    image: '/solutions/digital-3.png',
  },
  {
    title: 'CRM',
    nav: 'CRM',
    body: 'Lifecycle journeys across email, SMS and WhatsApp that turn first orders into repeat customers.',
    image: '/solutions/digital-4.png',
  },
  {
    title: 'Social Media Management',
    nav: 'Social Media Management',
    body: 'Always-on social calendars, community management and content production that keep your brand in the feed.',
    image: '/solutions/digital-5.png',
  },
  {
    title: 'Analytics & Attribution',
    nav: 'Analytics & Attribution',
    body: 'One view of spend and revenue across every channel, so budget follows what actually drives growth.',
    image: '/solutions/digital-6.png',
  },
]

export const ecosystem: {
  name: string
  headline: string
  body: string
  capabilities: string[]
  logo?: string
  icon: LucideIcon
}[] = [
  {
    name: 'BuzzCollabs',
    headline: 'Influencer Marketing, Connected\nFrom Discovery to Results.',
    body: 'BuzzCollabs brings the entire influencer marketing workflow into one connected platform. From finding the right creators to managing collaborations and measuring campaign outcomes, brands can manage every stage with greater visibility and control. A centralized influencer marketing platform that helps brands discover creators, manage campaigns, coordinate product seeding and measure performance — all in one place.',
    capabilities: [
      'Creator Discovery',
      'Campaign Management',
      'Product Seeding',
      'Performance Tracking',
      'Affiliate Management',
      'ROI Dashboards',
    ],
    logo: '/solutions/logo-buzz.png',
    icon: Users,
  },
  {
    name: 'WEDIDX',
    headline: 'Digital Experiences,\nDesigned to Convert.',
    body: 'WEDIDX designs and builds the storefronts, landing pages and brand sites behind our D2C engine — fast, measurable and ready to scale with every launch.',
    capabilities: ['Storefront Design', 'Landing Pages', 'Headless Builds', 'CRO Testing', 'Site Performance', 'Maintenance'],
    icon: ShoppingBag,
  },
  {
    name: 'Marketing Portal',
    headline: 'Every Campaign,\nOne Command Centre.',
    body: 'A shared portal where brands and our teams plan, approve and track campaigns across marketplaces, social and search — with budgets and results side by side.',
    capabilities: ['Campaign Planning', 'Creative Approvals', 'Budget Tracking', 'Channel Calendars', 'Asset Library', 'Reporting'],
    icon: Target,
  },
  {
    name: 'Knowledge Hub',
    headline: 'Market Know-How,\nOn Demand.',
    body: 'Playbooks, compliance guides and category research collected from every launch we run — so each new brand starts with what the last one learned.',
    capabilities: ['Entry Playbooks', 'Compliance Guides', 'Category Research', 'Pricing Benchmarks', 'Templates', 'Training'],
    icon: Boxes,
  },
  {
    name: 'Analytics Platform',
    headline: 'One Source of Truth\nfor Every Channel.',
    body: 'Sales, inventory and marketing data from every marketplace, storefront and store in one place — refreshed daily and built for decisions, not just dashboards.',
    capabilities: ['Sales Dashboards', 'Inventory Health', 'Ad Performance', 'Cohort Analysis', 'Forecasting', 'Alerts'],
    icon: BarChart3,
  },
  {
    name: 'AI & Automation (Future)',
    headline: 'Automating the Work\nBetween the Work.',
    body: 'Coming next: AI agents for listings, pricing, replenishment and customer support — taking routine operations off your team so they can focus on growth.',
    capabilities: ['Listing Generation', 'Dynamic Pricing', 'Replenishment', 'Support Agents', 'Anomaly Detection', 'Workflows'],
    icon: Bot,
  },
]

