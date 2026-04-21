# Central PA Ghostbusters — centralpaghostbusters.com

A full marketing site for the Central PA Ghostbusters fan-charity crew, built on Next.js 15 with a fully-featured Sanity headless CMS that non-technical editors can use from a browser.

> Who you gonna call? Whoever edits the site.

---

## What's in the box

**10 public pages** (all CMS-driven, all SEO-ready):

| Page | Route | What it's for |
| --- | --- | --- |
| Home / HQ | `/` | Hero, live alert ticker, stats band, charity marquee, featured upcoming events, mission, testimonials, CTA. |
| Events | `/events` | Searchable + filterable upcoming event grid, .ics calendar subscribe. |
| Past events archive | `/past-events` | Year-grouped archive with sticky year sidebar. |
| Event detail | `/events/[slug]` | Full event brief, RSVP card, related events, recaps. |
| Crew | `/team` | Full roster with bios, call signs, joined year, loadout. |
| About | `/about` | Origin story, 15-year timeline, charity partners, "join the crew", FAQ. |
| Gallery | `/gallery` | Lightbox-powered photo grid with captions and tags. |
| Book us | `/book` | Three booking tiers + full booking form that opens the user's email client. |
| News / dispatches | `/news` + `/news/[slug]` | Blog with author attribution, tagging, related posts. |
| Donate | `/donate` | Four giving tiers, partner list, non-monetary support. |
| Contact | `/contact` | General-purpose contact form with topic preselects (join, volunteer, etc.). |

**Infra:**

- `/studio` — embedded Sanity Studio. Content editors log in here to edit everything.
- `/sitemap.xml`, `/robots.txt` — auto-generated.
- `/events.ics` — a live calendar feed users can subscribe to from iCal / Google Calendar.
- Custom 404 with floating ghosts.

---

## Design system

- **Stack:** Next.js 15 (App Router, RSC, streaming) + TypeScript + Tailwind CSS 3.4 + Framer Motion + Lucide icons.
- **Fonts:** Orbitron (display), Inter (body), JetBrains Mono (mono/labels) — all via `next/font`, zero FOIT.
- **Palette:** Night-sky black, neutrona orange (`proton-*`), slime green (`ecto-*`), containment red, gold.
- **Signature touches:**
  - Floating SVG ghosts with individual float animations.
  - Proton-stream dividers with shadow glow.
  - Animated alert ticker ("Live PKE") in the hero.
  - Scanline overlay applied globally at 6% opacity.
  - Shimmer-gradient hero headline.
  - Charity marquee — pauseable on hover.
  - Sticky RSVP sidebar on event pages.
  - Lightbox gallery with keyboard navigation.
  - Card hover: subtle lift + proton-orange glow.

---

## Headless CMS (Sanity v3)

All content is modeled in `sanity/schemas/` and accessible to editors via the embedded Studio at `/studio`.

**Schemas:**

| Schema | Purpose |
| --- | --- |
| `siteSettings` | Singleton. Brand info, contact, social, stats (e.g. `$120K+ raised`). |
| `homePage` | Singleton. Hero copy, CTAs, alert-ticker messages, mission, testimonials, spotlight. |
| `event` | Upcoming & past events — auto-split by `startsAt`. Full rich-text description, photo gallery, recap. |
| `member` | Crew bios with role, call sign, joined year, gear, socials. |
| `galleryImage` | Hero-croppable images with tags, optional event linkage. |
| `post` | News / blog. Author ref, rich body, cover, tags, related. |
| `faq` | Q&A with categories. |
| `charity` | Charity partner with running total raised. |
| `page` | Generic CMS page for one-off content. |

Editors get a clean structured landing with singletons pinned at the top (Site Settings, Home Page), followed by document types (Events, Members, Gallery, News, Charities, FAQs, Pages).

**Graceful fallback:** When Sanity env vars are not set (or the dataset is empty) the site automatically falls back to curated mock data in [lib/mock-data.ts](lib/mock-data.ts) so the site is immediately usable as a demo — no CMS dependency required to see the finished design.

---

## Local development

```bash
# 1. Install
npm install

# 2. (Optional) create a real Sanity project
cp .env.example .env.local
# then fill in NEXT_PUBLIC_SANITY_PROJECT_ID + NEXT_PUBLIC_SANITY_DATASET

# 3. Run
npm run dev
```

Visit:
- `http://localhost:3000` — the site.
- `http://localhost:3000/studio` — the CMS.

Without Sanity env vars, the site renders with mock data and the Studio route will show a "project not found" message — totally fine for demo.

---

## Setting up the live CMS

1. Create a free Sanity account: https://sanity.io
2. Create a new project, grab the `Project ID` and create a `production` dataset.
3. Fill `.env.local`:
    ```
    NEXT_PUBLIC_SANITY_PROJECT_ID=xxxxx
    NEXT_PUBLIC_SANITY_DATASET=production
    ```
4. Visit `/studio`, sign in with the same Sanity account. Start creating content. The site auto-reads it.
5. (Optional) `npx sanity deploy` to also host the Studio at `*.sanity.studio` if you want a standalone editor URL.

---

## Deploying

### Vercel (recommended)

```bash
vercel
```

Set env vars in the Vercel dashboard to match `.env.example`. Incremental Static Regeneration is already wired on every page (`revalidate = 60-300`), so content updates propagate within a few minutes of publishing in the Studio.

### Other hosts

The site is a standard Next.js 15 App Router app. It runs on any Node 18+ host. The only environment-specific parts are the Sanity env vars — everything else is self-contained.

---

## File layout

```
app/                      # App Router pages + API routes
  page.tsx                  # Home
  layout.tsx                # Root layout, fonts, nav, footer, overlay
  globals.css               # Tailwind + theme utilities
  events/                   # Upcoming events + detail
  past-events/              # Archive
  team/                     # Crew
  about/                    # About + timeline + FAQ
  gallery/                  # Lightbox gallery
  book/                     # Booking tiers + form
  news/                     # Blog + detail
  donate/                   # Donation tiers + partners
  contact/                  # Contact form
  studio/[[...tool]]/       # Embedded Sanity Studio
  events.ics/               # iCal feed route
  not-found.tsx             # 404
  sitemap.ts / robots.ts    # SEO

components/
  brand/Logo.tsx            # No-ghost logo
  layout/Navigation.tsx     # Desktop + mobile nav
  layout/Footer.tsx         # Big footer
  home/*                    # Home page sections
  ui/*                      # Reusable UI primitives

sanity/
  schemas/                  # All 9 content types
  client.ts                 # GROQ client
  queries.ts                # All read queries
  types.ts                  # TypeScript types
  env.ts                    # Env-var reader with safe fallback

lib/
  data.ts                   # Sanity-or-mock fetch helpers
  mock-data.ts              # Ready-to-go demo content
  utils.ts                  # cn, date helpers, etc.

sanity.config.ts            # Studio config (pinned singletons)
tailwind.config.ts          # Theme (proton / ecto / gold palette)
```

---

## Handing it to the crew

Once Sanity is configured, editors can do all of the following **without touching code**:

- Add a new upcoming event with its own gallery and recap.
- Move an event from upcoming to past — happens automatically based on date.
- Add a new crew member with portrait, bio, and call sign.
- Post a news dispatch with author + related posts.
- Update the alert ticker messages on the home page.
- Roll in a new charity partner with running total raised.
- Swap the hero title, subtitle, and CTAs.
- Post new FAQs.

All changes ship to production within 60 seconds via ISR.

---

## License

Site code: © Central PA Ghostbusters. The Ghostbusters brand, no-ghost logo, and related IP are the property of Sony Pictures / Columbia Pictures. This project is a fan-made, non-commercial tribute.
