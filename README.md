# Burgundy Noir

Burgundy Noir is Jane Karla’s modeling portfolio. It includes a filterable book of high-fashion, editorial, and commercial work, a runway page, casting digitals, a printable comp card, and bookings.

The model book uses matching 4:5 portrait frames across all disciplines and offers a compact contact sheet that shows every photograph uncropped. The URL remembers the current discipline, layout, and open photograph, so a casting team can revisit or share the same view.

The homepage’s selected-work carousel supports touch, mouse dragging, and keyboard controls. The header theme switch saves the visitor’s light or dark preference. The opening animation plays once per tab and respects reduced motion.

## Design ideas to revisit

- Select three frames that show a full-length fashion look, a close-up, and runway work. [Sheila Muchina](https://sheila-muchina.vercel.app/)
- Add two named shoot albums to the model book, with a cover, a short photo sequence, and verified credits. [Arena Zeynalian](https://missarmeniaarena.com/modeling.html) · [Dara Model](https://daramodel.com/portfolio/)
- Give casting teams one shareable page for digitals, measurements, the printable comp card, and bookings. [Olha Novitska](https://novitskaolha.com/) · [FEE](https://itsmefee.com/)
- Add runway imagery or a short walk reel to the Runway page. [Emma Garces](https://www.emmagarces.com/) · [Paradise Rodriguez-Bordeaux](https://www.paradiserodriguez-bordeaux.com/model)

## Run locally

Use Node.js 22.22 or later. The lockfile is included.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm run check` for TypeScript checks, `npm run build` to create the production site in `dist/`, or `npm run preview` after a build to check the production output. On PowerShell, use `npm.cmd` in place of `npm` if the execution policy blocks npm’s PowerShell wrapper.

## Edit the portfolio

| To update | Edit |
| --- | --- |
| Professional name, hero name styling, tagline, biography, specialties, experience, base, representation, and bookings email | [src/data/modelData.ts](src/data/modelData.ts). Update both `name` and the two `displayName` parts for a consistent name across the site and comp card. |
| Height, bust, waist, hips, dress or shirt size, shoe size, hair, and eyes | Add confirmed fields to `model.measurements`. Values are strings so they can include the appropriate units and sizing system. Blank values are omitted. |
| Runway experience, showcase, and organizations | Update the `runway` data in `src/data/modelData.ts`. |
| Instagram and other professional links, headings, and sharing metadata | [src/data/siteConfig.ts](src/data/siteConfig.ts). Paste the full verified URL into `social.instagramUrl`, and update the social preview for launch. The site title uses the name from `modelData.ts`. |
| Black, white, and burgundy palette or typography | [src/styles/theme.css](src/styles/theme.css). The light and dark modes share the burgundy accents. |

The bookings page uses `model.bookingEmail` to open a draft in the visitor’s mail app with prompts for the project type, shoot date, location, and image usage.

### Replace photographs

1. Place portfolio photographs in `public/images/jane-karla/`. Use descriptive filenames and export a WebP at the original resolution plus a smaller variant for thumbnails. The current book uses 480 px thumbnails and the hero uses a 640 px thumbnail.
2. Edit [src/data/portfolioData.ts](src/data/portfolioData.ts). Supply a unique `id`, `category`, `title`, and `alt` for each photograph. `localImage` builds the image paths and `srcSet` from the ID and the exported dimensions. Each entry also supports `description`, `photographer`, `creditUrl`, and `objectPosition`.
3. Update `heroPhoto`, the discipline `cover` IDs, and `photoRoles` for the homepage, About, Runway, Contact, the model book, and both comp-card sides. Preview the crops on mobile and desktop. The 1200 × 630 sharing image is `public/images/jane-karla/social-preview.jpg`.
4. Edit `model.digitals` when replacing the casting reference photographs. Supply a label and alt text for each angle.
5. Update [IMAGE_CREDITS.md](IMAGE_CREDITS.md) with the creator, source, permission or license, and required credit for each asset. Confirm the authorized uses include any crops, social previews, and printing or PDF distribution needed for the comp card.

### Print the comp card

Open `/comp-card` and select **Print / save as PDF**. The print layout uses landscape orientation and places the front and back on separate pages. Select your printer or the browser’s **Save as PDF** destination and leave browser headers and footers off for a clean result.

## Deploy

Run `npm ci` and `npm run build` on the host, then publish `dist/` at the site's root. Vite emits an `index.html` for each route, including the legacy `/pageantry` link to Runway, plus `404.html`. Use a host that serves directory indexes or enables clean URLs. On hosts without directory index resolution, configure the extensionless routes to serve their matching `/route/index.html` files. A fallback to `/index.html` also supports browser routing, though it serves home metadata when crawlers request those paths.

Set the build environment variable `SITE_URL` or `siteConfig.siteUrl` to the launch origin for absolute Open Graph image URLs and canonical URLs. The site includes per-route HTML metadata for social crawlers. Use the hosting provider’s preview deployment to verify a direct visit to `/portfolio?category=editorial` and `/comp-card`.

On GitHub Pages, select **GitHub Actions** as the publishing source in the repository’s Pages settings. The deployment workflow builds and publishes `dist/` on pushes to `main`. It reads the origin and base path from Pages. For a build hosted under a subpath elsewhere, set `SITE_BASE_PATH` to the mount path, such as `/jane-karla-portfolio/`.

## Instagram organization

Use Highlights for **High Fashion**, **Editorial**, **Commercial**, **Runway**, and **Behind the Scenes**. Publish full looks, strong portraits, commercial photographs, short walk videos, and approved behind-the-scenes material. Place the published portfolio URL in the Instagram bio so casting teams can reach the model book, digitals, comp card, and booking details directly.
