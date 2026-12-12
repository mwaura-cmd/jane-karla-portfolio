import { model } from './modelData.ts';
import { withBase } from './sitePaths.ts';

export const siteConfig = {
  brand: model.name,
  siteUrl: '', // Set the production origin here or with SITE_URL when building.
  socialImage: '/images/jane-karla/social-preview.jpg',
  socialImageAlt: `Black-and-white portrait of ${model.name} beside her name and modeling specialties on a burgundy background.`,
  socialImageWidth: 1200,
  socialImageHeight: 630,
  social: {
    instagramUrl: '', // Paste the model's full, verified Instagram profile URL.
    tiktok: { name: 'karla.', url: '' },
    professionalLinks: [] as { label: string; url: string }[],
  },
  home: {
    heroStatement: model.location,
    disciplinesHeading: ['Modeling work'],
    selectedHeading: ['Selected work'],
    invitation: ['Bookings & collaborations'],
  },
  headings: {
    portfolio: ['Model book'],
    about: [`About ${model.name}`],
    runway: ['Runway'],
    digitals: ['Model', 'digitals'],
    contact: ['Bookings'],
    compCard: ['Comp card'],
  },
};

const runwayPage = { title: 'Runway', description: `${model.name} has five years of runway modeling experience and walked at ${model.runway.showcase}.` };

export const pages = {
  '/': { title: 'Commercial, High Fashion & Runway Model', description: `${model.name} is a commercial, high-fashion, and runway model based in ${model.location}. View her model book and casting materials.` },
  '/portfolio': { title: 'Model Book', description: `Explore ${model.name}’s commercial, high-fashion, and editorial work, from studio portraits and full-length looks to product photography.` },
  '/about': { title: 'Biography & Measurements', description: `Meet ${model.name}, a commercial, high-fashion, and runway model based in ${model.location}. Read her biography and view her measurements.` },
  '/runway': runwayPage,
  '/pageantry': runwayPage,
  '/digitals': { title: 'Casting Digitals', description: `View ${model.name}’s casting digitals, including full-length, waist-up, and profile photos, alongside her measurements.` },
  '/contact': { title: 'Bookings', description: `Contact ${model.name} for casting, commercial campaigns, editorial shoots, and runway bookings.` },
  '/comp-card': { title: 'Model Comp Card', description: `View or print ${model.name}’s two-sided comp card with her portfolio photos, measurements, and booking details.` },
} as const;

export type PagePath = keyof typeof pages;
export const missingPage = { title: 'Page unavailable', description: `Find your way back to ${model.name}’s portfolio.` };

export function getPageMeta(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const page = Object.hasOwn(pages, path) ? pages[path as PagePath] : missingPage;
  const title = path === '/' ? `${siteConfig.brand} | ${page.title}` : `${page.title} | ${siteConfig.brand}`;
  return { title, description: page.description };
}

export function getSocialImage(origin = siteConfig.siteUrl, base = '/') {
  const image = withBase(siteConfig.socialImage, base);
  return origin ? new URL(image, origin).href : image;
}
