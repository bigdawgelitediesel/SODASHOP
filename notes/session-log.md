# SODASHOP session log

## 2026-10-19

- Repo created and cloned to `C:\Users\Parts\Desktop\SODASHOP`.
- Instruction: everything from this chat gets saved and pushed here.
- Project details not yet captured. Next: what the soda shop is, where, and what we are building first.

### Site rebuild (same day)

- Pulled every page of jukeboxsoda.com (Squarespace): home, about, contact, hidden hits, store + 5 product pages. Six menus and the tour poster were image-only, so all drinks, prices, add-ins, event tiers, and tour stops were transcribed into `lib/data.ts`.
- Built a Next.js 16 + Tailwind 4 site with 8 routes: /, /menu, /tour, /events, /hidden-hits, /store, /about, /contact.
- Deployed to Vercel: https://jukebox-soda-shop.vercel.app (project `jukebox-soda-shop`). Deploy with `vercel deploy --prod --yes`.
- Verified desktop (1440) and mobile (390) with headless Chrome: no horizontal overflow on any page.

Open items for Jacob:
- The ✸ marker on the original main menu has no legend. Rendered as a "shop favorite" star; confirm meaning or remove (`star: true` in data.ts).
- Store checkout still runs through Squarespace product pages. To sell directly, add Stripe/Shopify later.
- Contact form is mailto-based. A real form backend (Formspree, Resend) is a small follow-up.
- The trailer photo shows a DoorDash sticker but no listing was found online. Add the link if one exists.
- Custom domain: point jukeboxsoda.com at Vercel when ready to switch off Squarespace.
- Tour dates are hard-coded per week in `tourWeek`. Update weekly, or wire to a Google Sheet later.

### Domain prep (same day)

- Pointed store "Buy Now" links (`site.originalStore`) at the Squarespace built-in domain `pepper-rabbit-3jjr.squarespace.com` so checkout keeps working after jukeboxsoda.com moves to Vercel.
- Plan for the switch: add jukeboxsoda.com + www in Vercel, then in GoDaddy DNS replace the Squarespace A/CNAME records with A @ 76.76.21.21 and CNAME www cname.vercel-dns.com. Leave MX/TXT (email) alone. Then remove the custom domain from Squarespace so the built-in domain stops redirecting.
- Phone number changed to (605) 490-5383 (`site.phone` / `site.phoneHref`).
- Removed the soda-base pills shown beside drink names (`DrinkRow` in `components/ui.tsx`). The `base` field stays in `lib/data.ts` but is no longer displayed.
- Classic Hits on /menu are now grouped by soda family (Mountain Dew, Sprite, Fanta, Dr Pepper, Coke, Root Beer, Lemonade), built automatically from each drink's `base` (`classicHitGroups` in `lib/data.ts`).
- Added Sprite Zero to the Sprite section heading (`extraVariants` in `lib/data.ts`).
- Star meaning confirmed: starred drinks can be made completely sugar free except for purées (natural sugar). Added the note under the drink cards on /menu (`sugarFreeNote`) and changed the star tooltip.
- Starred "Deep in the Gulp of Texas" (sugar-free option).
- Starred "Hydro Twist" (sugar-free option).
- Extras add-ins on /menu now use the same rounded-chip style as Syrups.
- Added plain "Cream" to the Creams extras.
- Renamed the "Fresh" extras heading to "Fresh Fruit".
- Added the Sugar & Soul Home Bakery logo ("Baked by") to the Tiny Toons card on /menu (`maker` on the sweet treat, logo at `public/img/sugar-and-soul-logo.webp`).
- Added The Cake Pop Kitchen logo ("Baked by") to the Cake Pops card on /menu.
- Linked The Cake Pop Kitchen and Sugar & Soul Home Bakery to their Facebook pages from their "Baked by" credits on /menu (`maker.facebook`).
- Apple Tracks blurb now says "homemade caramel".
- Replaced the family photo on Home and About with the new crew-in-front-of-the-trailer photo (`public/img/family-trailer.webp`). Old `photo-1432.webp` is no longer used.
- Added a teal "Hidden Hits" button to the home page hero, next to See the Menu / Tour Dates / Book an Event.
- Home hero background is now a daytime trailer photo (`public/img/trailer-day.webp`), cropped above the old (801) number painted on the trailer. `trailer-night.webp` is still used on About and as the social share image.
- Added "Another One Bites the Apple" to Backstage Pass Cool Rhythms.
- Header logo now has a transparent background (`public/img/logo-clear.webp`) so it blends into the cream nav. The footer (navy) keeps the original white-backed logo, now `public/img/logo-sticker.webp`.
- Moved "Another One Bites the Apple" from Backstage Cool Rhythms to Backstage Classic Hits.
- Backstage Pass drinks now list alphabetically in each section (`byName` in `lib/data.ts`), so new ones land in order automatically.
- Test: added a round top-down photo of "Spice Up Your Life" beside its Fall Seasonal description (`photo` field on `fallMenu.drinks`, image `public/img/spice-up-your-life.webp`).
- Spice Up Your Life photo is now an oval matching the cup rim (`spice-up-your-life-top.webp`).
- Re-cropped the Spice Up Your Life photo to show the front lip of the cup (`spice-up-your-life-rim.webp`).
- Swapped in the owner-cropped Spice Up Your Life photo showing more of the cup (`spice-up-your-life-cup.webp`).
- Spice Up Your Life photo is now a cutout of the cup top with the background removed and the bottom fading out (`spice-up-your-life-cutout.webp`), no frame.
- Added a cutout photo (with lime) to "Oops! I Bit It Again" on the Fall Seasonal menu (`oops-i-bit-it-again-cutout.webp`).
- Added a cutout photo to "Apple Bottom Sips"; all three Fall Seasonal drinks now have photos (`photo` on `fallMenu.drinks`).
- Added Lavender to the syrup add-ins.
- Renamed the Marshmallow syrup to Toasted Marshmallow.
- Syrup add-ins are now listed alphabetically.
- Brews Just Wanna Have Fun and Twist and Sip now say Toasted Marshmallow.
- Tiny Toons blurb now credits Sugar & Soul Home Bakery.
- Reverted the Tiny Toons card blurb; the Sugar & Soul credit now goes in the home page Sweet Treats intro instead.
- Warm Ups priced at $4.50 (16 oz), shown in the Warm Ups pill.
- Tour Oct 22: Founders Park now 9 AM to 4 PM, plus a second Thursday stop at the Stevens vs. Central football game (SD School of Mines, kickoff to end of game). Tour list keys now use day + title so a day can have more than one stop.
- Football game stop now shows 6:00 PM kickoff.
- Added a site-wide pop-up (`announcement` in `lib/data.ts`, `components/Announcement.tsx`) announcing the Thursday Oct 22 changes. Shows once per visitor and stops after 11:59 PM Thursday Mountain time.
- Pop-up now shows on every visit and reload (no longer remembered as closed); still stops at the end of Thursday.
- Football game stop and pop-up now name O'Harra Stadium.
- Tour updated to Oct 26 to Nov 1 (Oyate Tue, private event Wed, Founders Thu/Fri, Fleet Farm Sat, Hidden Hits Sun).
- Removed the outdated "View this week's tour poster" link from /tour.
- Halloween look for the Sat Oct 31 Fleet Farm stop: orange card, "🎃 Halloween" tag, bat/ghost accents, and a "Monster Mash" note (`holiday` field on tour stops); 🎃 on the home tour strip.
- Added the Oct 26 to Nov 1 tour poster to /tour, shown below the schedule and tappable for full size (`tourWeek.poster`, `public/menus/tour-2026-10-26.webp`). Old poster removed.
- /menu section bar now highlights the section in view and slides that button into view on phones (`components/MenuJump.tsx`).
- Replaced the night trailer photo (showed the old (801) number) with the cropped daytime photo on About, and a new 1200x630 link-preview image `public/img/og-trailer.jpg`. Removed `trailer-night.webp`.
- Store intro now says "Prices subject to tax" (was "Taxes included"), matching the rest of the site.
- Home: moved the Hidden Hits winners photo (`photo-2922.webp`) from Sweet Treats into the Hidden Hits section; Sweet Treats now shows the intro beside the price list.
- Warm Ups now list two sizes: 16 oz $4.50 and 24 oz $6.50 (`fallMenu.warmUps.sizes`).
- Home hero now leads with the logo and "The Jukebox Soda Shop" as the big headline; tagline and Rapid City moved underneath. Header shows the business name on phones too.
- Home hero: removed the logo above the name; "THE / JUKEBOX / SODA SHOP" now set in fonts matching the logo (Bree Serif for JUKEBOX with red outline, Poppins ExtraBold for THE and SODA SHOP; `.font-logo` / `.font-logo-sans`).
- Home hero: JUKEBOX a little bigger.
- Home hero: tightened the gap between THE and JUKEBOX.
- Added Jukey the mascot (`public/img/jukey.webp`, background removed) standing on the X of JUKEBOX in the home hero, with a gentle dance animation (`.jukey-dance`, off for reduced-motion users).
- Jukey is now three layers (`jukey-body`, `jukey-arm-right`, `jukey-arm-left`.webp): body hops with a little squash, right hand waves, left peace-sign hand wiggles (`.jukey-hop/.jukey-wave/.jukey-peace` in globals.css). Replaces the stiff whole-body sway.
- Trial: moved the sugar-free star note to the top of the main drinks on /menu (was below them).
- Jukey no longer hops; only the wave and peace-sign wiggle remain.
- Thu Oct 29 changed to "Down for the day" (was Founders Park).
- Hid the tour poster (it still showed Thursday at Founders Park) and added a pop-up for Thu Oct 29: down for the day, back Friday at Founders Park. Pop-up expires end of Thursday.
- Fri Oct 30 also down for the day. Pop-up now covers Thu and Fri, points to Saturday at Fleet Farm, and expires end of Friday.
- Tour updated to Nov 2 to Nov 8: Oyate Tue, Black Hills Studio of the Arts Wed (back lot), Jukey Day Thu (Founders Park 9 to 2:30, then Stevens High parent teacher conferences 3:30 to 7:30), Founders Fri, BHSU football in Spearfish Sat. Mon rehearsing and Sun Hidden Hits kept as the usual. `holiday` on tour stops now takes emoji/decor/mascot/bg so it works beyond Halloween. Expired pop-up set to null.
- Thursday tags now say "Jukey Sticker Day"; removed the celebrate note.
- Added the Nov 2 to Nov 8 tour poster (`tour-2026-11-02.webp`), removed the old one, and named this week's Hidden Hits partner (Letter and Light Co. Black Hills) on Sunday.
- Swapped in the updated Nov 2 to Nov 8 poster (`tour-2026-11-02b.webp`) and changed Saturday BHSU football to 1:00 PM to 4:00 PM to match it.
- SEO fixes: `metadataBase` from `siteUrl` (link previews were pointing at localhost), canonical tag on every page, `app/robots.ts` and `app/sitemap.ts`, FoodEstablishment JSON-LD in the layout, spaces in the home h1 so it reads "THE JUKEBOX SODA SHOP", keyword titles and descriptions (all under 160 chars).
- Tue Nov 3: removed the Oyate Health Center stop; now "Down for the day".
- Hid the Nov 2 to Nov 8 poster (shows Tuesday at Oyate) and added a pop-up for Tue Nov 3: down for the day, back Wednesday at Black Hills Studio of the Arts. Expires end of Tuesday (MST).
- Tiny Toons flavors: "Seasonal Flavor" tag replaced with "White Chocolate Chip Pumpkin".
- Tiny Toons blurb: removed "Ask about our current seasonal flavor."
- Home hero tagline now in Poppins semibold italic (was Pacifico script). Loaded Poppins 600/800 + italic; THE and SODA SHOP pinned to extrabold.
- Removed TikTok from the site (social icons and Google business data); only Facebook and Instagram remain.
- Fri Nov 6 Founders Park now 9:00 AM to 4:00 PM; swapped in the updated poster (`tour-2026-11-02c.webp`) and showed it again.
- Created Facebook/Instagram "Come find the trailer" ads in `marketing/ads/` (3 designs × square + story, ad text and targeting in its README). Not part of the website.
- Tour updated to Nov 9 to Nov 15 (Oyate Tue, off Wed/Thu, Robbinsdale Elementary Fri, Happy Tails Haven Horse Rescue Sat, Hidden Hits with Littles Ones Trading Sun). Last week's poster removed; new poster pending.
- Added the Nov 9 to Nov 15 tour poster (`tour-2026-11-09.webp`).
- Hidden Hits partner corrected to "Little Ones Trading"; swapped in the corrected poster (`tour-2026-11-09b.webp`).
- Swapped in the updated Nov 9 to Nov 15 poster (`tour-2026-11-09c.webp`); Saturday now "Happy Tails Haven Horse Rescue and Sanctuary" with a "Fall Festival" note, matching it.
- Warm Ups 16 oz price raised to $5.50 (24 oz stays $6.50).
- Business email changed to contact@jukeboxsoda.com (footer, contact page, contact form, Google business data).
- jukeboxsoda.com is live on the new site (checked: both addresses load it, jukeboxsoda.com redirects to www, secure certificate valid, canonical/sitemap/link previews now use www.jukeboxsoda.com, contact@ email and this week's tour showing). Ads README now links to jukeboxsoda.com/tour.
- Business email switched back to jukeboxsodashop@gmail.com for now (contact@jukeboxsoda.com not working yet).
- Tour updated to Nov 16 to Nov 22 (Oyate Tue, off Wed, Knollwood Heights Elementary Thu, Founders Fri, Faith Lutheran Church Sat 8 to 2, Hidden Hits with Rapid Energy Nutrition Sun). Old poster removed.
- Added the Nov 16 to Nov 22 poster (`tour-2026-11-16.webp`); Saturday now "Turkmas Bazaar at Faith Lutheran Church" to match it.
- Sunday Hidden Hits drop times (5, 6, 7 PM) added back.
- Business email switched back to contact@jukeboxsoda.com.
- Fri Nov 20: Founders Park stop replaced with "Closed today"; poster hidden (it still shows Friday at Founders Park).
- Pop-up for Fri Nov 20: closed today, back Saturday at the Turkmas Bazaar. Expires end of Friday (MST).
- Upgraded Next.js 16.4.2 to 16.4.6 (security fix flagged by the build). npm audit: 0 vulnerabilities. All pages checked at phone and desktop sizes.
- Added site icons from the jukebox logo: app/favicon.ico (16-64px), app/icon.png (192px), app/apple-icon.png (180px, cream background). Removed app/icon.webp (Next.js ignores .webp icons, so the site had none).
- Friday Nov 20 pop-up now ends at 4:00 PM MST.
- Renamed "Tiny Toons" cookies to "Tiny Tunes" everywhere (Sweet Treats card, Fall Seasonal treats, home page Sweet Treats intro).
- Tour updated to Nov 23 to Nov 29: only stop is Oyate Health Center Tue Nov 24, 7 AM to 2 PM; Thanksgiving Thu marked closed; other days off. Old poster removed.
- Sun Nov 29: Hidden Hits with Kristina's Sweet Delights (5, 6, 7 PM).
