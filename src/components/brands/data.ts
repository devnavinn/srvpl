const wall = [
  ['aikuniu', 'Aikuniu'],
  ['baby-glory', 'Baby Glory'],
  ['cote-ciel', 'Côte&Ciel'],
  ['dareworks', 'Dareworks'],
  ['divoom', 'Divoom'],
  ['fungoofun', 'Fungoofun'],
  ['basa', 'Basa'],
  ['bitmo-lab', 'Bitmo Lab'],
  ['lofree', 'Lofree'],
  ['novium', 'Novium'],
  ['moft', 'MOFT'],
  ['maogoublue', 'Maogoublue'],
  ['mah', 'MaH'],
  ['latta-alv', 'Latta Alv'],
]

export const partnerBrands = wall.map(([slug, name]) => ({ name, src: `/brands/wall/${slug}.png` }))

export const ownedBrands = [
  {
    name: 'GERM KIDS',
    body: 'creates premium drinkware, backpacks, lunch accessories, and everyday essentials for children, combining playful designs, durable materials, and practical features that make learning, travel, and daily adventures more fun.',
    tag: 'Babies & kids',
    logo: '/brands/logo-germ.png',
    src: '/brands/germ-kids.png',
  },
  {
    name: 'stanz.',
    body: 'designs minimal desk and travel organisers for people who like their everyday carry calm, compact and considered.',
    tag: 'Lifestyle',
    logo: '/brands/logo-stanz.png',
    src: '/industries/brand-bag.png',
  },
  {
    name: 'allocacoc',
    body: 'reimagines everyday power and home accessories with modular, design-led products that make modern living simpler.',
    tag: 'Home & Living',
    logo: '/brands/logo-allocacoc.png',
    src: '/industries/brand-pan.png',
  },
  {
    name: 'BLACKSMITH',
    body: 'builds rugged, well-crafted gear for the outdoors and the everyday, made to be used hard and kept for years.',
    tag: 'Outdoor',
    logo: '/brands/logo-blacksmith.png',
    src: '/industries/brand-bottle.png',
  },
]

const logo = (name: string, src: string) => ({ name, src })
const w = (slug: string, name: string) => logo(name, `/brands/wall/${slug}.png`)
const c = (slug: string, name: string) => logo(name, `/brands/category/${slug}.png`)
const allocacoc = logo('allocacoc', '/brands/logo-allocacoc.png')

/** "Global Brands. Diverse Categories." — the 3C list follows the design; the other lists are first drafts. */
export const categories = [
  {
    id: '3c',
    label: '3C',
    title: '3C Category',
    body: 'Computers, communication and consumer electronics — the devices, peripherals and accessories people use every day, brought to market with the compliance, after-sales and channel coverage the category demands.',
    tags: ['Accessories', 'Appliances', 'Audio', 'Computer Peripherals', 'Personal Care', 'Photography'],
    brands: [
      w('divoom', 'Divoom'),
      allocacoc,
      c('bebird', 'Bebird'),
      c('howcat', 'howCat'),
      c('levitx', 'LEVITX'),
      w('moft', 'MOFT'),
      c('cheerdots', 'Cheerdots'),
      c('hexcal', 'HEXCAL'),
      w('dareworks', 'Dareworks'),
      w('lofree', 'Lofree'),
      w('bitmo-lab', 'Bitmo Lab'),
      w('basa', 'Basa'),
    ],
  },
  {
    id: 'lifestyle',
    label: 'Lifestyle',
    title: 'Lifestyle Category',
    body: 'Design-led everyday carry, bags and personal accessories for consumers who choose brands as much for how they look as for what they do.',
    tags: ['Bags', 'Everyday Carry', 'Fashion Accessories', 'Travel', 'Gifting'],
    brands: [w('cote-ciel', 'Côte&Ciel'), w('moft', 'MOFT'), w('mah', 'MaH'), w('latta-alv', 'Latta Alv'), w('maogoublue', 'Maogoublue'), logo('stanz.', '/brands/logo-stanz.png')],
  },
  {
    id: 'home-kitchen',
    label: 'Home & Kitchen',
    title: 'Home & Kitchen Category',
    body: 'Kitchenware, home power and living accessories that make modern homes simpler, distributed across marketplaces, quick commerce and modern retail.',
    tags: ['Cookware', 'Home Power', 'Storage', 'Small Appliances', 'Décor'],
    brands: [allocacoc, w('novium', 'Novium'), w('basa', 'Basa'), logo('BLACKSMITH', '/brands/logo-blacksmith.png')],
  },
  {
    id: 'babies-kids',
    label: 'Babies & Kids',
    title: 'Babies & Kids Category',
    body: 'Safe, playful and durable products for children and parents — launched with the certification and trust-building the category requires.',
    tags: ['Drinkware', 'Backpacks', 'Feeding', 'Toys', 'Nursery'],
    brands: [logo('GERM Kids', '/brands/logo-germ.png'), w('baby-glory', 'Baby Glory'), w('aikuniu', 'Aikuniu'), w('fungoofun', 'Fungoofun')],
  },
  {
    id: 'office',
    label: 'Office',
    title: 'Office Category',
    body: 'Keyboards, desk setups and work accessories for hybrid professionals, sold through electronics, marketplace and corporate channels.',
    tags: ['Keyboards', 'Desk Setup', 'Laptop Accessories', 'Stationery'],
    brands: [w('lofree', 'Lofree'), w('moft', 'MOFT'), w('dareworks', 'Dareworks'), c('hexcal', 'HEXCAL')],
  },
  {
    id: 'pet',
    label: 'Pet',
    title: 'Pet Category',
    body: 'Smart and everyday pet-care products for a fast-growing category of owners who treat pets as family.',
    tags: ['Smart Feeders', 'Grooming', 'Litter', 'Toys'],
    brands: [c('howcat', 'howCat'), c('cheerdots', 'Cheerdots')],
  },
]
