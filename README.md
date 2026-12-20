# Habesha Catalog — Next.js static export + Sanity

## Run
```bash
npm install
cp .env.example .env.local   # leave NEXT_PUBLIC_SANITY_PROJECT_ID empty to use the mock catalog
npm run dev                  # http://localhost:3000
npm run build                # static site in ./out
```

## Connect Sanity
1. Create a project at sanity.io/manage, note the project ID.
2. Put it in `.env.local` as `NEXT_PUBLIC_SANITY_PROJECT_ID` and `SANITY_STUDIO_PROJECT_ID`.
3. `npm run studio` to add Site Settings (document id `siteSettings`), categories, and products. Publish them.
4. `npm run build`. The data layer (`src/lib/catalog.ts`) switches from mock data to Sanity automatically.
5. Because the site is static, set up a Sanity webhook to trigger a rebuild on your host (Netlify, Cloudflare Pages, Vercel) whenever content is published.

Categories with no published products are hidden automatically.
