# The Jukebox Soda Shop website

This repo is the website for The Jukebox Soda Shop, a family-owned mobile dirty-soda trailer in Rapid City, South Dakota. It replaced the old Squarespace site at jukeboxsoda.com.

- Live: https://www.jukeboxsoda.com (jukeboxsoda.com redirects to www; https://jukebox-soda-shop.vercel.app also works)
- Stack: Next.js 16 (App Router), Tailwind 4, TypeScript. Fully static, no database, no backend.

## Where things live

- `lib/data.ts` is the single source of truth for ALL content: drinks, prices, add-ins, Backstage Pass, Sweet Treats, the seasonal menu, event packages, tour dates, store products, phone, email, socials. Most requests ("change a price", "add a drink", "update this week's tour dates") are edits to this file only.
- `app/<route>/page.tsx` are the pages: `/` (home), `/menu`, `/tour`, `/events`, `/hidden-hits`, `/store`, `/about`, `/contact`, `/lean-on-me`.
- `components/` holds Nav, Footer, Socials, ContactForm, and shared UI (PageHero, MenuCard, DrinkRow).
- `app/globals.css` has the color tokens and the retro `.card` / `.btn` / `.pill` styles. Keep custom classes inside `@layer components` so Tailwind utilities can override them.
- `public/img` has the logo (`logo-clear.webp` transparent for light backgrounds, `logo-sticker.webp` white-backed for dark), trailer photos, and product photos. `public/menus` has the original printable menu PNGs.
- `notes/session-log.md` is the running project log. Append to it when you make meaningful changes.

## Common tasks

**Update weekly tour dates:** edit `tourWeek` in `lib/data.ts` (range + the 7 stops, and `poster`: drop the new poster in `public/menus/` with a dated name, or set `poster: null`). Keep `off: true` for days off (`badge` changes the "Day off" tag). A day can have more than one stop. `holiday` dresses a stop up for a special day (tag, note, tint, emoji or Jukey in the corner). Then build, commit, push, deploy.

**Add or change a drink:** add to the right array in `lib/data.ts` (`classicHits`, `highNotes`, `coolRhythms`, `kidsBop`, or `backstage.*`). Fields: `name`, `mix`, `base` (the soda; Classic Hits are grouped on the menu by soda family, with "Diet X" and "X Zero" under X) and `star` (marks a drink that can be made sugar free except for purées; explained by `sugarFreeNote`).

**Pop-up announcements:** edit the `announcements` list in `lib/data.ts` (each has title, lines, link, optional `starts` and `expires` as ISO times; Rapid City is UTC-6 in summer, UTC-7 in winter). Several can be scheduled; `components/Announcement.tsx` shows the first one whose window includes now, on every visit and reload. Use an empty list for no pop-ups, and remove expired entries.

**Charity drive:** edit `charityDrive` in `lib/data.ts` (title, partner, blurb, donation link, button text, image, `endsLabel`, `ends` as an ISO time, and `progress` for the latest progress graphic: drop the new image in `public/img/` with a dated name and update its label and alt text). The section hides itself in the browser after `ends`; set it to `null` to remove it for good.

**Lean on Me initiatives:** add to `leanOnMeInitiatives` in `lib/data.ts` (newest first; `status` "active" or "completed", optional `results`, image in `public/img/`). `/lean-on-me` lists current and past ones; the home page has a button to it.

**Change prices:** `pricing`, `kidsPrice`, `caffeineShot`, `syrupAddIns.price`, `extraAddIns.price`, `eventTiers`, `eventAddOns`, `eventTerms`.

**Swap the seasonal menu:** edit `seasonalMenu` in `lib/data.ts` (season name, dates, 3 drinks, warm ups, treats), update the `jump` label in `app/menu/page.tsx`, and replace the printable PNG in `public/menus/`.

**Store:** products link to the existing Squarespace checkout (`site.originalStore` + product slug). The site does not take payments itself.

**Contact form:** opens a prefilled email (mailto) to `site.email`. No form backend.

## Build, test, deploy

```
npm install
npm run dev            # local preview at http://localhost:3460
npm run build          # must pass before committing
git add -A && git commit -m "..." && git push
```

The repo is connected to Vercel. A push to `main` deploys to production automatically. Do not run `vercel deploy` unless the Git connection is broken.

Always run `npm run build` before pushing. TypeScript errors fail the build.

## SEO

- `siteUrl` in `lib/data.ts` is the public address. On Vercel it follows the production domain automatically, so it becomes jukeboxsoda.com once that domain is connected. It feeds `metadataBase` (link previews), canonical tags, `app/sitemap.ts`, and `app/robots.ts`.
- Each page sets `title`, `description` (keep under 160 characters, say "dirty soda" and "Rapid City" where natural), and `alternates.canonical`. Add new pages to `app/sitemap.ts`.
- `app/layout.tsx` holds the LocalBusiness (FoodEstablishment) JSON-LD built from `site`.

## Design rules

- Retro soda-fountain look: cream background, ink navy, red, teal, yellow. Flat colors, thick ink borders, hard offset shadows. No gradients on surfaces, no glossy effects.
- Fonts: Lilita One (display), Pacifico (script accents), Nunito (body), loaded via next/font.
- Every drink name is a song pun. Keep that voice in any new copy.
- Mobile first. Check at 390px wide. No horizontal scroll.
- Keep menus as real text, never images, so they stay searchable and easy to edit.

## Open items

- Domain is live on Vercel. DNS is at GoDaddy (A @ 76.76.21.21, CNAME www to Vercel). GoDaddy once reset the A record to "WebsiteBuilder Site": if the site shows a GoDaddy placeholder, check that record first. Keep the Microsoft 365 email records (MX, TXT, autodiscover, selector1/2, etc.).
- Tour dates are hard-coded weekly. A Google Sheet or simple JSON feed could replace that later.
- A real contact-form backend (Formspree, Resend) would replace the mailto form.
