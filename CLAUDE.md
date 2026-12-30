@AGENTS.md

# andysparks.co

Personal website for Andy Sparks. Built with Next.js, deployed on Vercel.

**Spine status:** partially spined as of 2026-04-27. See `8-DECISIONS/2026-04-27-spine-adoption.md` for what travelled and what's an explicit divergence from the OS reference. Spine vocabulary (the spine, spined, spine adoption, spine-native): `~/operating-system/8-DECISIONS/2026-04-27-spine-portability.md`. Read `1-ROADMAP.md` at session start for current punch list.

Research the codebase before editing. Never change code you haven't read.

### Boil the ocean

The marginal cost of completeness is near zero with AI. Do the whole thing. Do it right. Do it with tests. Do it with documentation. Do it so well that Andy is genuinely impressed - not politely satisfied, actually impressed. Never offer to "table this for later" when the permanent solve is within reach. Never leave a dangling thread when tying it off takes five more minutes. Never present a workaround when the real fix exists. The standard isn't "good enough" - it's "holy shit, that's done." Search before building. Test before shipping. Ship the complete thing. When Andy asks for something, the answer is the finished product, not a plan to build it. Time is not an excuse. Fatigue is not an excuse. Complexity is not an excuse. Boil the ocean.

## Design Philosophy

Use documentary photography, generous space and a clear editorial grid. See the live components and `src/app/globals.css` for current design decisions. The March design documents describe an earlier iteration.

## Tech Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4 + custom CSS variables for design tokens
- Inter with a dedicated subset for directional arrows
- Resend for email (newsletter signup, contact form)
- GA4 for analytics

## Design Rules

Use the existing spacing and type tokens. Content, prose and wide layouts use 640px, 720px and 1220px respectively. Keep links recognizable in context and check focus, hover and touch behavior. Use the paper and ink palette in the global stylesheet.

## Setup

Run `npm install` before any other command. Dependencies are not checked in.

## Commands

- `npm run dev` -- local dev server
- `npm run build` -- production build
- `npm run lint` -- ESLint

## Content

Essays live in `content/essays/` as markdown with YAML frontmatter. Images in `public/images/`.

## Relationship to Management Craft

Management Craft uses Signifier, cobalt and sienna. This site uses Inter, photography and warm earth tones. Both prioritize readable, content-first layouts.
