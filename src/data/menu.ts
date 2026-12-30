export type Category = 'Cocktails' | 'Shots' | 'Mocktails' | 'Spirits' | 'Wines' | 'Beers'

export type MenuItem = {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: Category
  available: boolean
  ingredients?: string
  badge?: string
}

export const categories: Category[] = ['Cocktails', 'Shots', 'Mocktails', 'Spirits', 'Wines', 'Beers']
export const drinkCategories = categories

export const categoryIntro: Record<Category, string> = {
  Cocktails: 'Mixed to order at the bar.',
  Shots: 'Rounds for the whole table.',
  Mocktails: 'Full flavour, no alcohol — for every guest at the table.',
  Spirits: 'A short, chosen wall of bottles. Ask for a pour list.',
  Wines: 'By the glass or the bottle, red, white and sparkling.',
  Beers: 'Cold, familiar and always available.',
}

/** Placeholder menu. Replace names, descriptions, prices and availability with the lounge's own. */
export const menuItems: MenuItem[] = [
  {
    id: 'ck-01',
    name: 'Watermelon Smash',
    description: 'Iced watermelon red, finished with basil and rosemary.',
    price: 1450,
    image: '/media/watermelon-smash.jpg',
    category: 'Cocktails',
    available: true,
  },
  {
    id: 'ck-02',
    name: 'Ruby & Sunset',
    description: 'A pair of foam-topped pours, one ruby and one golden, with dried citrus.',
    price: 1650,
    image: '/media/ruby-and-sunset.jpg',
    category: 'Cocktails',
    available: true,
  },
  {
    id: 'ck-03',
    name: 'Lychee Blush',
    description: 'A soft pink martini garnished with lychee.',
    price: 1350,
    image: '/media/lychee-blush.jpg',
    category: 'Cocktails',
    available: true,
  },
  {
    id: 'ck-04',
    name: 'Cherry Frost',
    description: 'A frozen red daiquiri-style pour with a cherry on top.',
    price: 1400,
    image: '/media/cherry-frost.jpg',
    category: 'Cocktails',
    available: true,
  },
  {
    id: 'ck-05',
    name: 'Strawberry Sunset Trio',
    description: 'Three tall fruit coolers topped with strawberry.',
    price: 1800,
    image: '/media/strawberry-trio.jpg',
    category: 'Cocktails',
    available: true,
  },
  {
    id: 'sh-01',
    name: 'Lemon Drop Round',
    description: 'A round of clear shots with lemon, made for the table.',
    price: 1500,
    image: '/media/lemon-shots.jpg',
    category: 'Shots',
    available: true,
  },
  {
    id: 'sh-02',
    name: 'Golden Tequila Tray',
    description: 'Salt-rimmed tequila shots with fresh lime.',
    price: 2000,
    image: '/media/tequila-tray.jpg',
    category: 'Shots',
    available: true,
  },
  {
    id: 'mk-01',
    name: 'Mocktail 01',
    description: 'Editable description. Add the fruit, the finish and the garnish.',
    price: 750,
    image: '/media/br-12.jpg',
    category: 'Mocktails',
    available: true,
    ingredients: 'Editable — fruit, syrup, soda, garnish.',
    badge: 'Sample',
  },
  {
    id: 'mk-02',
    name: 'Mocktail 02',
    description: 'Editable description. Note whether it is sweet, tart or herbal.',
    price: 800,
    image: '/media/br-12.jpg',
    category: 'Mocktails',
    available: true,
    ingredients: 'Editable — fruit, syrup, soda, garnish.',
    badge: 'Sample',
  },
  {
    id: 'mk-03',
    name: 'Mocktail 03',
    description: 'Editable description. Add the serve and the garnish.',
    price: 780,
    image: '/media/br-12.jpg',
    category: 'Mocktails',
    available: false,
    ingredients: 'Editable — fruit, syrup, soda, garnish.',
    badge: 'Sample',
  },
  {
    id: 'sp-01',
    name: 'Premium Spirit 01',
    description: '30ml or 60ml pour. Editable description for the bottle on the top shelf.',
    price: 1200,
    image: '/media/br-1.jpg',
    category: 'Spirits',
    available: true,
    ingredients: 'Served neat, on the rocks or with a splash.',
    badge: 'Sample',
  },
  {
    id: 'sp-02',
    name: 'Premium Spirit 02',
    description: 'Editable description. Add the producer, the region and the tasting note.',
    price: 1450,
    image: '/media/br-1.jpg',
    category: 'Spirits',
    available: true,
    ingredients: 'Served neat, on the rocks or with a splash.',
    badge: 'Sample',
  },
  {
    id: 'sp-03',
    name: 'Premium Spirit 03',
    description: 'Editable description. Add the bottle, the age and the finish.',
    price: 1800,
    image: '/media/br-1.jpg',
    category: 'Spirits',
    available: false,
    ingredients: 'Served neat, on the rocks or with a splash.',
    badge: 'Sample',
  },
  {
    id: 'wn-01',
    name: 'Red Wine 01',
    description: 'By the glass or the bottle. Editable description for the house red.',
    price: 900,
    image: '/media/br-15.jpg',
    category: 'Wines',
    available: true,
    ingredients: 'Glass 150ml. Bottle price on request.',
    badge: 'Sample',
  },
  {
    id: 'wn-02',
    name: 'White Wine 01',
    description: 'Chilled and crisp. Editable description for the house white.',
    price: 900,
    image: '/media/br-22.jpg',
    category: 'Wines',
    available: true,
    ingredients: 'Glass 150ml. Bottle price on request.',
    badge: 'Sample',
  },
  {
    id: 'wn-03',
    name: 'Sparkling 01',
    description: 'For the toast. Editable description for the sparkling selection.',
    price: 1400,
    image: '/media/br-12.jpg',
    category: 'Wines',
    available: true,
    ingredients: 'Glass 150ml. Bottle price on request.',
    badge: 'Sample',
  },
  {
    id: 'br-01',
    name: 'Beer 01',
    description: 'Served cold in the bottle. Editable description and brand.',
    price: 350,
    image: '/media/br-22.jpg',
    category: 'Beers',
    available: true,
    badge: 'Sample',
  },
  {
    id: 'br-02',
    name: 'Beer 02',
    description: 'Draught, poured to order. Editable description and brand.',
    price: 400,
    image: '/media/br-22.jpg',
    category: 'Beers',
    available: true,
    badge: 'Sample',
  },
  {
    id: 'br-03',
    name: 'Beer 03',
    description: 'A lighter pour. Editable description and brand.',
    price: 380,
    image: '/media/br-22.jpg',
    category: 'Beers',
    available: false,
    badge: 'Sample',
  },
]

export const money = (n: number) => `KSh ${n.toLocaleString('en-KE')}`
