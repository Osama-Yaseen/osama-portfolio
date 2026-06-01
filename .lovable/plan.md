## Premium Portfolio for Osama Yasin — Senior Flutter Developer

A single-page (multi-route) modern portfolio site built on TanStack Start, styled with Tailwind v4 design tokens. Dark-first Midnight Indigo theme with an electric indigo accent (#4f46e5), Space Grotesk display + DM Sans body, and a bento-grid driven composition.

### Design system

- Tokens defined in `src/styles.css` (oklch equivalents of #0a0a1a / #141432 / #1e1e5a / #4f46e5).
- Accent gradient (`--gradient-primary`), glow shadow (`--shadow-glow`), soft card surface, hairline borders.
- Typography: Space Grotesk for headings (tight tracking, large display sizes), DM Sans for body.
- Reusable utility classes: `.bento-card`, `.glow-border`, `.story-link`, fade-in / scale-in scroll reveals via Intersection Observer hook.
- Fully responsive: bento collapses to single column on mobile, sticky compact nav, generous spacing.

### Routes

- `/` — full portfolio (one long page with anchored sections, each its own component).
- Section anchors used only for in-page scrolling from the nav.
- SEO: unique title/description/og tags in `index.tsx` head.

### Section breakdown (bento-grid driven)

1. **Nav + Hero**
   - Floating glass nav: logo monogram "OY", links (About, Skills, Experience, Projects, Services, Contact), theme toggle.
   - Hero bento: large headline tile ("Senior Flutter Developer crafting production mobile apps"), intro paragraph, three CTAs (View Projects, Download CV, Contact Me), plus a stylized phone-mockup tile showing a faux Flutter app UI built in pure CSS/SVG (no fake screenshots), and a small stats tile (years of experience, apps shipped, platforms).

2. **About Me**
   - Two-column bento: narrative tile + highlight tiles (Clean Architecture, Riverpod/BLoC, Localization AR/EN, Firebase).
   - Confident rewrite of CV summary — focused on production mobile, scalability, product thinking.

3. **Skills & Technologies** (bento of category cards)
   - Mobile Development: Flutter, Dart
   - Architecture & State: Clean Architecture, MVVM, Riverpod, BLoC/Cubit, Provider, GetX, GoRouter
   - Backend & APIs: Firebase (Firestore, Auth, Storage, Messaging), REST, Dio, SignalR, SQLite, SQL Server
   - Tools: Git, Azure DevOps, TFS, Jira
   - App Publishing: App Store, Google Play, in-app purchases, localization, push notifications

4. **Experience** — vertical timeline cards
   - Al Ameed Coffee (2025–present) — Senior Flutter
   - Smart Eye Global (2025–present) — Senior Flutter, IoT energy/water monitoring
   - eSense Software (2022–2025) — Mobile Developer, Xamarin→Flutter migration
   - Al-Ahliyya Amman University (2021–2022) — Mobile & Web
   Each card: role, company, dates, 2–3 bullet outcomes, tech badges.

5. **Projects** — bento of mobile app showcase cards
   - Al Ameed Coffee App (e-commerce, 500K+ users, AR/EN, Clean Architecture)
   - Slice — smart bill-splitting (OCR receipts, item assignment, tax/tip, freemium, IAP) — store links from CV
   - Butterfly / Smart Energy IoT App (SignalR live data, Firebase, Grafana)
   - Alebtisama Clinic App (bilingual dental, doctors, branches, booking)
   - MovieMate (TMDb + Firebase)
   - eSense Government App (offline-first, Xamarin→Flutter)
   - University App (Al-Ahliyya, leave/reports/announcements)
   Each card: name, short description, key features list, tech stack badges, role, stylized phone-frame visual using CSS gradients (no fake screenshots).

6. **Achievements / Impact**
   - Stat tiles drawn strictly from CV: apps published to App Store & Google Play, 500K+ user app revamp, bilingual AR/EN apps, government-grade migration delivered, IoT real-time monitoring shipped, enterprise & university clients.

7. **Services**
   - Flutter app development, Figma → UI implementation, App Store/Google Play publishing, Firebase & API integration, maintenance & performance.

8. **Contact**
   - Headline "Let's build something great together".
   - Contact form (name, email, message) — client-side only, mailto fallback (no backend per scope).
   - Direct contact tiles: email, phone, location (Amman), GitHub placeholder, LinkedIn placeholder.

9. **Footer** — compact, copyright, quick links, social.

### Content rules followed

- All copy derived strictly from the CV (Osama Yasin, Amman, +962 78 254 2456, osama.shehdeh.yaseen@gmail.com).
- No invented metrics, companies, or links. Slice store links from CV included; LinkedIn/GitHub left as editable placeholders.
- "Butterfly IoT" framed as the Smart Eye energy/water monitoring app (the closest CV match) and noted as such in copy.

### Technical details

- New files under `src/components/portfolio/`: `Nav.tsx`, `Hero.tsx`, `About.tsx`, `Skills.tsx`, `Experience.tsx`, `Projects.tsx`, `Achievements.tsx`, `Services.tsx`, `Contact.tsx`, `Footer.tsx`, plus `PhoneMockup.tsx` and `BentoCard.tsx` primitives.
- New hook `src/hooks/use-reveal.ts` for IntersectionObserver-based scroll reveals.
- `src/styles.css` extended with Midnight Indigo tokens + gradients/shadows; Space Grotesk + DM Sans loaded via Google Fonts in `__root.tsx` head links.
- `src/routes/index.tsx` rewritten to compose the portfolio sections and set proper SEO meta.
- CV PDF copied to `public/osama-yasin-cv.pdf` so the "Download CV" button serves it directly.
- Lucide icons throughout; no external image dependencies — phone mockups and visuals are CSS/SVG.

### Out of scope

- No backend, no contact form submission service, no CMS, no auth.
- No invented testimonials, logos, or analytics numbers beyond what the CV states.
