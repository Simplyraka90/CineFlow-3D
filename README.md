# French Fry Co. — Motion UI concept
Unofficial frontend proposal based on the supplied Instagram screenshots. Original AI-generated food imagery, sample prices, no real orders or franchise commitments. Next.js App Router, TypeScript, Framer Motion, Lenis and CSS/SVG. CSS handles the responsive layout; no real-time Three.js model is included.

## Run
From the extracted folder (package.json at root): `npm install`, then `npm run dev`. Open http://localhost:3000. Run `npm run build` and `npm run typecheck` before deployment. Import the repository into Vercel after a successful local build.

## Pages
Home, menu, dynamic menu details, about, locations, franchise, creator collaboration, gallery, cart, contact, FAQ, privacy, terms, admin. `/admin` is an unauthenticated local demo; do not use real data. Menu and inquiries persist in localStorage. No backend, payments, email delivery or actual bookings. Clear site storage to reset. Brand announcements reflect supplied screenshots only; verify before publishing. Directions link is a search query, not a verified pin. Generated images are not actual product photographs.

## Verification
npm registry DNS failed in the build environment. Source syntax and archive checks only; dependency installation, full type checking, production build, browser rendering and device testing not verified. Fonts use Google Fonts with system fallbacks. Motion is image-based, not 3D geometry.
