# VARIETY

Premium Indian ethnic fashion website built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, Lucide React Icons, and shadcn-style UI components.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Open http://localhost:3000

## Project Structure

- `app/` — Next.js App Router pages and global layout
- `components/` — reusable UI components and site shell
- `sections/` — page sections for hero, collections, gallery, locations, and more
- `data/` — structured content and site data
- `lib/` — utility helpers
- `styles/` — additional style notes
- `public/images/` — custom premium SVG artwork assets

### Photography & Replacing Images

This project uses curated photography stored under `public/images/photography/` to give the site a warm, authentic festive look.

To replace imagery with your own photos (recommended: export from your Variety Instagram or store library):

1. Export or save images you want to use, optimized for web (JPEG/WEBP, 72-120 DPI).
2. Place them in `public/images/photography/` using these recommended filenames to map to the site sections:
   - `hero.jpg`
   - `women-salwar.jpg`, `women-kurtis.jpg`, `women-wedding.jpg`
   - `men-kurta.jpg`, `men-festive.jpg`
   - `kids-wear.jpg`
   - `diwali.jpg`, `eid.jpg`, `wedding.jpg`, `family.jpg`, `party.jpg`, `daily.jpg`
   - `trending-1.jpg` ... `trending-4.jpg`
   - `gallery-1.jpg` ... `gallery-6.jpg`
   - `fabric-texture.jpg` (optional subtle background texture)

3. Restart the dev server if necessary. Next.js normally hot-reloads static assets but a restart ensures caches clear.

4. Verify licensing and permissions for any photos used in production (Instagram images often require permission).
