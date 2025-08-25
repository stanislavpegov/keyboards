export type Product = {
  id: string;
  slug: string;
  name: string;
  model: 'AG61' | 'TK68' | 'TK61';
  subtitle: string;
  priceCLP: number;
  perMonth?: string;
  inStock: boolean;
  mlUrl: string;
  tags: string[];
  images: { url: string; alt: string }[];
};

// Single provided image re-used for demo; replace with your real photos per modelo
const IMG = 'https://hyperpc.ru/cache/hp_part_img/hyperpc-keyboard-tkl-color-black-and-purple-conf-1200-fit-389x219.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    slug: 'ag61-black-purple',
    name: 'Teclado Mecánico TKL',
    model: 'AG61',
    subtitle: 'Black/Purple G3MS Sapphire',
    priceCLP: 11200,
    perMonth: 'desde $4.170 CLP/mes',
    inStock: true,
    mlUrl: 'https://www.mercadolibre.cl/',
    tags: ['teclados mecanicos gamer','AG61','RGB','60%','Chile'],
    images: [
      { url: IMG, alt: 'AG61 negro/morado vista frontal' },
      { url: IMG, alt: 'AG61 detalle de teclas' },
    ],
  },
  {
    id: 'p2',
    slug: 'tk68-green',
    name: 'Teclado Mecánico TKL',
    model: 'TK68',
    subtitle: 'Green G3MS Sapphire',
    priceCLP: 11200,
    perMonth: 'desde $4.170 CLP/mes',
    inStock: true,
    mlUrl: 'https://www.mercadolibre.cl/',
    tags: ['teclados gamer chile','TK68','65%','RGB'],
    images: [
      { url: IMG, alt: 'TK68 verde vista frontal' },
      { url: IMG, alt: 'TK68 iluminación' },
    ],
  },
  {
    id: 'p3',
    slug: 'tk61-purple',
    name: 'Teclado Mecánico TKL',
    model: 'TK61',
    subtitle: 'Purple G3MS Sapphire',
    priceCLP: 11200,
    perMonth: 'desde $4.170 CLP/mes',
    inStock: true,
    mlUrl: 'https://www.mercadolibre.cl/',
    tags: ['teclado mecanico chile','TK61','60%','Ofertas'],
    images: [
      { url: IMG, alt: 'TK61 púrpura vista frontal' },
      { url: IMG, alt: 'TK61 lateral' },
    ],
  },
  {
    id: 'p4',
    slug: 'tk61-white',
    name: 'Teclado Mecánico TKL',
    model: 'TK61',
    subtitle: 'White G3MS Sapphire',
    priceCLP: 11200,
    perMonth: 'desde $4.170 CLP/mes',
    inStock: true,
    mlUrl: 'https://www.mercadolibre.cl/',
    tags: ['teclados mecanicos baratos','TK61','blanco','gaming'],
    images: [
      { url: IMG, alt: 'TK61 blanco vista superior' },
      { url: IMG, alt: 'TK61 detalle' },
    ],
  },
];
