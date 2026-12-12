import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { heroImageSizes, heroPhoto, photoUrls } from './src/data/portfolioData.ts';
import { getPageMeta, getSocialImage, pages, siteConfig } from './src/data/siteConfig.ts';
import { withBase } from './src/data/sitePaths.ts';

function escapeHtml(text: string) {
  const entities: Record<string, string> = { '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;' };
  return text.replace(/[&"<>]/g, (character) => entities[character]);
}

function pageMetadata(path: string, base: string) {
  const { title, description } = getPageMeta(path);
  const origin = process.env.SITE_URL || siteConfig.siteUrl;
  const socialImage = getSocialImage(origin, base);
  const canonical = origin && Object.hasOwn(pages, path) ? new URL(withBase(path, base), origin).href : '';
  const meta = (attribute: string, key: string, content: string) =>
    `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`;
  const hero = photoUrls(heroPhoto, base);
  const heroPreload = path === '/' && hero.src
    ? `<link rel="preload" as="image" href="${escapeHtml(hero.src)}"${hero.srcSet
      ? ` imagesrcset="${escapeHtml(hero.srcSet)}" imagesizes="${escapeHtml(heroImageSizes)}"`
      : ''} fetchpriority="high" />`
    : '';

  return [
    `<title>${escapeHtml(title)}</title>`,
    meta('name', 'description', description),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', siteConfig.brand),
    meta('property', 'og:image', socialImage),
    meta('property', 'og:image:alt', siteConfig.socialImageAlt),
    meta('property', 'og:image:width', String(siteConfig.socialImageWidth)),
    meta('property', 'og:image:height', String(siteConfig.socialImageHeight)),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', socialImage),
    meta('name', 'twitter:image:alt', siteConfig.socialImageAlt),
    ...(heroPreload ? [heroPreload] : []),
    ...(canonical ? [`<link rel="canonical" href="${escapeHtml(canonical)}" />`, meta('property', 'og:url', canonical)] : []),
  ].join('\n    ');
}

function portfolioPages(): Plugin {
  const marker = '<!-- page-metadata -->';
  let base = '/';
  return {
    name: 'portfolio-pages',
    configResolved(config) {
      base = config.base;
    },
    transformIndexHtml(html, context) {
      if (!context.server) return html;
      const requestPath = (context.originalUrl ?? context.path).split('?')[0];
      const path = requestPath.startsWith(base) ? `/${requestPath.slice(base.length)}` : requestPath;
      return html.replace(marker, pageMetadata(path, base));
    },
    async writeBundle(options) {
      const directory = resolve(options.dir ?? 'dist');
      const index = resolve(directory, 'index.html');
      const template = await readFile(index, 'utf8');
      for (const path of [...Object.keys(pages), '/404.html']) {
        const destination = path === '/404.html'
          ? resolve(directory, '404.html')
          : resolve(directory, `.${path}`, 'index.html');
        await mkdir(dirname(destination), { recursive: true });
        await writeFile(destination, template.replace(marker, pageMetadata(path, base)));
      }
    },
  };
}

export default defineConfig({
  base: withBase('/', process.env.SITE_BASE_PATH || '/'),
  plugins: [react(), tailwindcss(), portfolioPages()],
});
