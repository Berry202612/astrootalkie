# astrootalkie

An invite-only, AI-powered Vedic astrology and spiritual guidance platform.
Built with Next.js 15 (App Router and Server Actions), Tailwind CSS, Framer Motion, Lucide, Prisma and Neon Postgres.

## Quick start

```bash
npm install
cp .env.example .env.local     # fill in what you have; everything is optional for local dev
npm run dev                    # http://localhost:3000
```

All three of these work without any keys:

- **Signups.** With no `DATABASE_URL`, the server action validates the data, logs it and shows the confirmation screen with a small *demo mode* note. Nothing is saved.
- **AI chat.** With no AI key, a built-in mock astrologer streams replies based on your chart.

## Database (Neon + Prisma)

1. Create a free project at https://neon.tech.
2. Copy the **pooled** connection string into `DATABASE_URL` and the **direct** one into `DIRECT_URL` in `.env.local`. Prisma CLI reads `.env`, so either copy the values there too or run the commands with `dotenv`.
3. Push the schema:

   ```bash
   npx prisma db push
   npx prisma studio   # browse the Seeker table
   ```

The schema lives in [prisma/schema.prisma](prisma/schema.prisma). The `Seeker` model stores identity, birth details, focus areas, a derived chart snapshot (Moon sign, Sun sign, nakshatra) and an `InviteStatus` (`QUEUED → REVIEWING → INVITED | DECLINED`). Email is unique, so a second submission updates the existing row.

## AI chat providers

Set `AI_PROVIDER` in `.env.local`:

| Value       | Behaviour |
|-------------|-----------|
| `auto`      | Claude if `ANTHROPIC_API_KEY` is set, otherwise OpenAI if `OPENAI_API_KEY` is set, otherwise the mock |
| `anthropic` | Claude (`ANTHROPIC_MODEL`, default `claude-haiku-5-5`) |
| `openai`    | OpenAI (`OPENAI_MODEL`, default `gpt-4o-mini`) |
| `mock`      | Scripted astrologer, no network calls |

If a provider call fails before it streams anything, the route falls back to the mock, so the demo keeps working. The provider in use is reported in the `X-Astro-Provider` response header.

The 5-minute limit is enforced in two places: a countdown in the browser, and a cap of 12 user turns on the server in `/api/chat`.

## Project structure

```
prisma/schema.prisma          Seeker model + InviteStatus enum
public/                       manifest.webmanifest, icon.svg, sw.js (PWA)
src/app/
  layout.tsx                  Fonts (Cormorant Garamond + Manrope), metadata, PWA manifest
  page.tsx                    Landing page composition
  actions.ts                  submitSignup server action → Prisma upsert
  api/chat/route.ts           Streaming chat endpoint (Claude / OpenAI / mock)
  globals.css                 Tailwind layers + design tokens as component classes
src/lib/
  astro.ts                    Sidereal Sun/Moon, rashi, nakshatra, pada, life path (no deps)
  ai.ts                       Provider selection, system prompt, streaming generators, mock
  prisma.ts                   Prisma client singleton
  site.ts                     Brand name, tagline, chat minutes
src/components/
  Hero.tsx                    Multi-layer parallax hero: starfield, glowing orb, zodiac wheel, planets
  Starfield.tsx               Canvas stars with twinkle, pointer parallax, shooting stars
  AstrologerCarousel.tsx      Auto-advancing snap carousel with filters, status badges, ratings
  CosmicAvatar.tsx            Generated SVG avatars (pass `src` to use real AI portraits)
  SignupModal.tsx             3-step invite request → confirmation with chart preview
  AIChatDemo.tsx              Birth intake → streaming chat, typing indicator, 5:00 timer
  ModalProvider.tsx           Signup modal + shared birth profile (session storage)
  TrustMetrics, Features, HowItWorks, ChatSection, Testimonials, InstallSection, FinalCTA, Footer
  PWAPrompt.tsx + usePWAInstall.ts   Floating install banner, with iOS instructions
```

## Notes

- The chart maths is a low-precision approximation (Moon within about 1–2°), good enough for a teaser reading. For full kundlis, swap in Swiss Ephemeris (`swisseph`) on the server.
- Birth times are treated as IST. To support other time zones, add a geocoding/timezone lookup for the place of birth.
- The service worker only registers in production builds (`npm run build && npm start`).
- Brand and copy live in `src/lib/site.ts`. Colours live in `tailwind.config.ts` (`saffron`, `gold`, `obsidian`).
- The metrics and testimonials on the landing page are placeholder copy. Replace them with real figures before launch.
