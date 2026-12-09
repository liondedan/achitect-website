# Wales Design website

Marketing site for Wales Design, an architectural designer working across
Pembrokeshire and West Wales. Built with Next.js (Pages Router), React and
TypeScript, styled with CSS Modules.

## Getting started

Requires Node 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build, then generate `robots.txt` and the sitemap |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no emit |
| `npm test` | Jest, single run (`npm run test:watch` to watch) |

CI (`.github/workflows/ci.yml`) runs lint, typecheck, tests and a build on
every push to `main` and every pull request.

## Configuration

Environment variables are documented in `.env.example`.

- `NEXT_PUBLIC_SITE_URL` is the live origin. Canonical URLs, Open Graph URLs,
  structured data URLs, `robots.txt` and the sitemap all depend on it, so set
  it in the hosting environment before going live.
- The `SMTP_*` and `RECIPIENT_EMAIL` variables power the contact form. Mail is
  sent from `SMTP_FROM` (or `SMTP_USER`) with the visitor in `Reply-To`.

## Where things live

| Path | Contents |
| --- | --- |
| `src/config/site.ts` | Business name, phone, address, navigation and structured data. Empty fields are left out of the published markup. |
| `src/data/` | Page copy: about, process steps, FAQs and services |
| `src/pages/` | Routes, plus the contact API route in `api/contact.ts` |
| `src/components/Seo.tsx` | Title, description, canonical, Open Graph and JSON-LD for every page |
| `src/tests/` | Page and API tests. Component tests sit beside their components. |
| `website_content.md` | Plain-text copy of the site wording, for review. The code is the source of truth. |

Images are in `public/`. When adding one, record its pixel width and height
alongside it in the data so the layout does not shift while it loads.
