# The Hangout Cafe

[Live site](https://saiharshilk.github.io/the-hangout-cafe/) · [Menu](https://saiharshilk.github.io/the-hangout-cafe/#/menu) · [Backyard](https://saiharshilk.github.io/the-hangout-cafe/#/backyard) · [Visit](https://saiharshilk.github.io/the-hangout-cafe/#/visit) · [Help](https://saiharshilk.github.io/the-hangout-cafe/#/help)

A static East Nashville neighborhood guide built with React, TypeScript, Vite, Tailwind utilities, React Router hash routes, GSAP ScrollTrigger, Three.js, React Three Fiber and Drei. No ordering or personal data collection.

## Develop and publish

Use Node 24. Run `npm ci`, then `npm run dev -- --port 5176`. Open the printed URL with the /the-hangout-cafe/ base. Run `npm run check` and `npm run build`. The dist directory includes a copy of the app for Pages 404 handling. Unknown hash routes show the custom lost dog screen.

With Chrome installed, run `npm test` for local viewport captures and `node verify.mjs http://localhost:5176/the-hangout-cafe/` to exercise controls. Both scripts accept a site URL. Without a URL verify.mjs targets production. Screenshots go in shots/.

Push main or dispatch Pages from GitHub Actions. The workflow installs locked packages, checks types, builds and deploys dist using the github-pages environment. Keep Pages set to GitHub Actions. If changing repositories update the Vite base, canonical URL, preview metadata and test URLs.

## Art and motion

Run `blender -b -P model.py` from the root with Blender 5.3 to regenerate public/cafe.glb. The Python helpers take horizontal position, depth toward the street, then height. Edit the palette and dimensions there. The export joins static architecture and landscaping by material. Scene.tsx adds the moving vehicle, door, service window, swing, typography and dog. Bean uses nested transform groups for the head and tail and scales the eyes to blink. The views array stores focus, azimuth, framing width and elevation. Drag or press arrow keys on the focused scene. The exploration button reveals camera stops. IntersectionObserver mounts nearby scenes. Reduced motion freezes idle loops and snaps camera changes.

Drinks and bakery items use procedural meshes. The pouring shader mixes stream colors during the scroll-triggered sequence. Run `node capture.mjs` with the local server running, then `cwebp shots/model.png -o public/fallback.webp` to refresh the shared non-WebGL café still.

## Content

Edit data.ts for contact links, hours, timezone, reviews link, rating, categories and FAQ tuples. Keep displayed hours synchronized with the Visit comparison and structured data in main.tsx. Add menu names to items under the corresponding group. Keep drinks and notes in matching order. Customize the preview in Scene.tsx and recommendation rules in Browse. Review excerpts in main.tsx were supplied with the brief.

Hours and offerings were cross-checked against [Restaurants10](https://www.restaurants10.com/US/Nashville/1004558862750706/The-Hangout-Caf%C3%A9) and [the ordering listing](https://airbnb.failover.uber.com/store/the-hangout-cafe/71mc4pVgS3WoOx96V9NNPA). Verify daily stock, rose cardamom availability, preparation options, prices, sizes, holiday hours, pet and laptop policies, allergens and ordering directly with staff. Rating and review count are a supplied snapshot. Models are illustrative. Several menu items share model families. The pour is choreographed, with no fluid physics. The building uses simplified window scenes. Large WebGL dependencies can delay the first render.

Original generated geometry and branding are included for this project. Fontsource distributes Bagel Fat One, DM Sans and Caveat under the SIL Open Font License. Lucide icons use the ISC license. See dependency packages for attribution and redistribution terms. No stock photography or generated food imagery.
