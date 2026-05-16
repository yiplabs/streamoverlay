# YipLabs Stream Overlay

Live stream overlay system for [Hunter Yip](https://hunteryip.com) (`@hunteryip`). Five Apple-liquid-glass scenes for OBS / Streamlabs Browser Sources, controlled live from a mobile-friendly admin panel backed by Supabase Realtime.

```
Phone (/admin)  →  Vercel API route  →  Supabase Postgres
                                            ↓ Realtime WebSocket
                              Streamlabs Browser Source (/code, /showcase, …)
```

End-to-end latency: ~200ms. Cost on free tiers: $0.

## Scenes

| URL              | Hotkey | Purpose                                        |
| ---------------- | ------ | ---------------------------------------------- |
| `/code`          | F1     | Code Focus — minimal HUD, max screen real estate |
| `/showcase`      | F2     | Full HUD: metrics, queue, socials              |
| `/starting-soon` | F3     | Animated countdown before stream goes live     |
| `/brb`           | F4     | Break scene with calm radial glow              |
| `/nda`           | F5     | Blur curtain for confidential client work      |

The landing page at `/` lists every scene with its hotkey — handy reference for setting up Streamlabs.

## Quick start

```bash
pnpm install   # or npm / yarn
pnpm dev
```

Then visit `http://localhost:3000`.

### Environment variables

Copy `.env.example` to `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ADMIN_PASSWORD=
```

Add the same four variables to your Vercel project settings.

### Supabase setup

1. Create a new project at [supabase.com](https://supabase.com).
2. Open the **SQL editor**, paste the contents of `supabase/schema.sql`, and run it.
3. Copy your project URL, anon key, and service-role key from **Settings → API** into your env vars.

That's it — Realtime is already enabled by the schema.

## Streamlabs / OBS setup

1. Deploy this app to Vercel and note your public URL (e.g. `hunter-overlay.vercel.app`).
2. In Streamlabs, create five scenes: **Code**, **Showcase**, **Starting Soon**, **BRB**, **NDA**.
3. In each scene, **Add Source → Browser Source**:
   - URL: `https://YOUR-VERCEL-URL.vercel.app/code` (or `/showcase`, `/starting-soon`, `/brb`, `/nda`)
   - Width: `1920`, Height: `1080`
   - **Uncheck** "Shutdown source when not visible"
   - **Check** "Refresh browser when scene becomes active"
4. Under each Browser Source, add **Display Capture** (your IDE) and **Video Capture** (webcam). Webcam goes inside the overlay's camera frame slot.
5. Set hotkeys in **Settings → Hotkeys**: F1=Code, F2=Showcase, F3=Starting Soon, F4=BRB, F5=NDA.
6. Open `YOUR-VERCEL-URL.vercel.app/admin/login` on your phone to control everything mid-stream.

## Hotkeys (in `/code`)

| Key   | Action                                       |
| ----- | -------------------------------------------- |
| `D`   | Toggle day / night mode for every overlay    |
| Space | +1 on the stream goal (writes to Supabase)   |

## How it works

- **Overlays** subscribe to Supabase Realtime channels. Any DB change pushes via WebSocket and the overlay re-renders.
- **Admin panel** writes via `/api/state`, `/api/queue`, `/api/social`, `/api/nda-tasks`. Each route uses the service-role Supabase client, bypassing RLS.
- **Auth** is a single password env var. Successful login sets an `httpOnly` cookie; middleware blocks every `/admin/*` route without it.
- **Streamlabs Chromium fix** — every `.glass` element forces GPU compositing via `transform: translateZ(0)` so `backdrop-filter` works correctly inside Browser Sources.

## Design system

Apple liquid glass — visionOS / macOS Tahoe Control Center. The full token system lives in `app/globals.css`. Key properties:

- Multi-stop diagonal gradient inside cards (12% → 6% → 4%)
- `::before` top sheen (25% white → transparent)
- `::after` corner radial highlight
- `backdrop-filter: blur(40px) saturate(180%)`
- Layered drop shadow + inset top/bottom edges

Fonts:

- **Cabinet Grotesk** — headlines, project titles
- **Geist** — body text
- **JetBrains Mono** — labels, timers, counters (letter-spacing `0.22em` on uppercase)

Colors:

- Night: accent `#00d4ff`
- Day:   accent `#2563eb`
- Live:  `#ff3b30`

## File layout

```
app/
  globals.css        — design system tokens + .glass component
  layout.tsx         — root layout, Toaster
  page.tsx           — landing page (Hunter's reference)
  code/              — F1 scene
  showcase/          — F2 scene
  starting-soon/     — F3 scene
  brb/               — F4 scene
  nda/               — F5 scene
  admin/             — mobile admin panel (password-gated)
  api/auth/          — cookie-based admin auth
  api/state/         — PATCH stream_state row
  api/queue/         — CRUD queue_items
  api/social/        — PATCH social_counts
  api/nda-tasks/     — CRUD nda_tasks
components/
  Glass.tsx          — reusable glass wrapper
  LiveTimer.tsx      — stream timer
  SocialCard.tsx     — avatar + handle + count
  QueueCard.tsx      — showcase queue item
  Countdown.tsx      — useCountdown hook
  BrandBadge.tsx     — Y badge + LIVE pill
  useStreamState.ts  — Supabase Realtime hooks
  admin/             — admin panel section components
  ui/                — shadcn-style primitives
lib/
  supabase.ts        — public + service-role clients
  types.ts           — DB row types
  utils.ts           — cn helper
supabase/
  schema.sql         — full DB schema, run once
middleware.ts        — protects /admin/*
```

## How to extend

### Add a new overlay scene

1. Create `app/<scene>/page.tsx`. Start by copying `app/code/page.tsx` as a baseline.
2. Mark the body as transparent in the effect: `document.body.classList.add('overlay')`.
3. Use `useStreamState()` to subscribe to live data; pull anything else with the matching hook in `components/useStreamState.ts`.
4. Add the scene to the `SCENES` constant in `app/admin/page.tsx` and to the `scenes` array in `app/page.tsx`.

### Add a new admin section

1. Add a new column to `stream_state` (or a new table) via migration.
2. Re-export the row type from `lib/types.ts`.
3. Drop a `<Section>` block into `app/admin/page.tsx` with `Input` / `Switch` / `Button` controls. Use the `update()` helper for `stream_state` fields — it debounces writes to `/api/state`.
4. For a new table, mirror `app/api/queue/route.ts` and add a `use*` hook in `components/useStreamState.ts`.

### Wire in real social counts

Replace the manual fields in `/admin` with a cron job (Vercel Cron) that hits each platform's API and writes to `social_counts`. The overlay needs no changes — Realtime takes care of it.
