import { withBase } from './sitePaths.ts';

export interface PhotoAsset {
  src: string;
  alt: string;
  srcSet?: string;
  objectPosition?: string;
  width?: number;
  height?: number;
}

export function photoUrls(photo: PhotoAsset, base: string) {
  const prefix = withBase('/', base);
  return {
    src: withBase(photo.src, base),
    srcSet: photo.srcSet?.replace(/(^|,\s*)\/(?!\/)/g, (_match, separator: string) => `${separator}${prefix}`),
  };
}

export const categories = {
  'high-fashion': { name: 'High fashion', cover: 'wide-brimmed-hat' },
  editorial: { name: 'Editorial', cover: 'blue-studio-portrait' },
  commercial: { name: 'Commercial', cover: 'outdoor-product-portrait' },
} as const;

export type Category = keyof typeof categories;
export type PortfolioView = 'book' | 'contact-sheet';
export const categoryOrder = Object.keys(categories) as Category[];

export interface PortfolioPhoto extends PhotoAsset {
  id: string;
  category: Category;
  title: string;
  description?: string;
  photographer?: string;
  creditUrl?: string;
  featured?: boolean;
}

function localImage(id: string, width: number, height: number, thumbnailWidth = 480) {
  const stem = `/images/jane-karla/${id}`;
  const src = `${stem}.webp`;
  return {
    src,
    srcSet: `${stem}-${thumbnailWidth}.webp ${thumbnailWidth}w, ${src} ${width}w`,
    width,
    height,
  };
}

const bluePortrait = {
  id: 'blue-studio-portrait',
  ...localImage('blue-studio-portrait', 900, 600, 640),
  alt: 'Jane Karla rests her folded arms on a black chair against a teal backdrop.',
  objectPosition: '56% 43%',
};

export const heroPhoto: PhotoAsset = bluePortrait;
export const heroImageSizes = '(max-width: 699px) 100vw, 65vw';

export const portfolio: PortfolioPhoto[] = [
  {
    ...bluePortrait,
    category: 'editorial',
    title: 'Teal studio portrait',
    featured: true,
  },
  {
    id: 'dark-denim-studio',
    ...localImage('dark-denim-studio', 504, 672),
    category: 'high-fashion',
    title: 'Denim in the studio',
    alt: 'Jane Karla poses in a black bandeau and light-wash jeans against a dark backdrop.',
    objectPosition: '50% 40%',
  },
  {
    id: 'red-carpet-look',
    ...localImage('red-carpet-look', 768, 1024),
    category: 'high-fashion',
    title: 'Red carpet look',
    alt: 'Jane Karla wears a black bandeau and a floor-length black skirt on a red carpet.',
    objectPosition: '50% 67%',
  },
  {
    id: 'outdoor-product-portrait',
    ...localImage('outdoor-product-portrait', 648, 648),
    category: 'commercial',
    title: 'Outdoor product portrait',
    alt: 'Jane Karla smiles while holding up a branded cup outdoors.',
    objectPosition: '51% 42%',
  },
  {
    id: 'daylight-portrait',
    ...localImage('daylight-portrait', 664, 902),
    category: 'commercial',
    title: 'Daylight portrait',
    alt: 'Jane Karla poses with her hands raised beside her face against a pale backdrop.',
    objectPosition: '50% 37%',
  },
  {
    id: 'denim-and-stool',
    ...localImage('denim-and-stool', 576, 768),
    category: 'editorial',
    title: 'Denim and stool',
    alt: 'Jane Karla sits sideways on a white stool in light-wash jeans and black heels.',
    objectPosition: '48% 42%',
  },
  {
    id: 'amber-spotlight',
    ...localImage('amber-spotlight', 720, 720),
    category: 'editorial',
    title: 'Amber spotlight',
    alt: 'Jane Karla closes her eyes in a circular amber spotlight with her shadow behind her.',
    objectPosition: '52% 54%',
    featured: true,
  },
  {
    id: 'sunglasses-in-blue',
    ...localImage('sunglasses-in-blue', 600, 900),
    category: 'editorial',
    title: 'Sunglasses in blue',
    alt: 'Jane Karla wears sunglasses and a black bodysuit in front of a blue backdrop.',
    objectPosition: '50% 35%',
  },
  {
    id: 'olive-and-black',
    ...localImage('olive-and-black', 600, 900),
    category: 'high-fashion',
    title: 'Olive and black',
    alt: 'Jane Karla crouches in a black top, olive trousers, and heeled boots against a gray backdrop.',
    objectPosition: '51% 61%',
  },
  {
    id: 'wide-brimmed-hat',
    ...localImage('wide-brimmed-hat', 600, 840),
    category: 'high-fashion',
    title: 'Wide-brimmed hat',
    alt: 'Jane Karla holds the brim of a pale hat while wearing a black crop top and pleated skirt.',
    objectPosition: '50% 36%',
  },
];

export function photoById(id: string): PhotoAsset {
  return portfolio.find((photo) => photo.id === id) ?? { src: '', alt: '' };
}

export const photoRoles = {
  introduction: 'daylight-portrait',
  about: 'sunglasses-in-blue',
  runway: 'red-carpet-look',
  contact: 'amber-spotlight',
  selected: ['wide-brimmed-hat', 'dark-denim-studio', 'outdoor-product-portrait', 'amber-spotlight', 'olive-and-black'],
  bookOpening: ['blue-studio-portrait', 'wide-brimmed-hat', 'dark-denim-studio', 'outdoor-product-portrait', 'daylight-portrait', 'amber-spotlight', 'red-carpet-look'],
  compFront: 'blue-studio-portrait',
  compBack: ['dark-denim-studio', 'daylight-portrait', 'wide-brimmed-hat', 'red-carpet-look'],
};

export function portfolioLink({ category, view, photo }: {
  category?: Category; view?: PortfolioView; photo?: string;
} = {}) {
  const params = new URLSearchParams();
  if (category) params.set('category', category);
  if (view === 'contact-sheet') params.set('view', view);
  if (photo) params.set('photo', photo);
  const query = params.toString();
  return query ? `/portfolio?${query}` : '/portfolio';
}
