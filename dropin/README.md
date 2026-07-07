# Chain Lightning — Animated Lightning Drop-In

This package matches your project structure. Drop the folders in, delete three old
files, run the dev server, then push. Nothing else in your project changes.

## 1. Copy these files into your project (overwrite / add)

    app/page.tsx          → REPLACE your existing app/page.tsx
    app/layout.tsx        → REPLACE your existing app/layout.tsx
    components/boltPath.ts        → NEW
    components/HeroStrike.tsx     → NEW
    components/BoltDivider.tsx    → NEW
    components/CtaStrike.tsx      → NEW
    components/ElectricButton.tsx → NEW

## 2. Delete these three old, now-unused components

    components/DecorativeLightning.tsx
    components/LightningBolt.tsx
    components/LightningTransition.tsx

(The new page.tsx no longer imports them. Leaving them in place won't break the
build, but they're dead code — cleaner to remove.)

## 3. Run it locally

    npm run dev

Open http://localhost:3000. You should see:
  - Hero: black stage → bolt strikes down → screen flash → text builds up (once per load)
  - Dividers: a thin bolt screeches across to draw each section border on scroll
  - Deliverables: no logos, tighter spacing, clear hover, + rotates to × when open
  - Process: smaller cards, text always visible (no empty space)
  - CTA: two bolts fire in from left/right onto the glowing, crackling button

## 4. Deploy

    git add .
    git commit -m "Animated lightning flow: hero strike, bolt dividers, CTA dual-strike"
    git push

Vercel auto-builds and deploys in about a minute.

## Notes

- No new dependencies. Uses framer-motion (already installed) + inline SVG.
- All copy, text sizes, colors (#F5C400), and the Afacad Flux font are unchanged.
- The logo (chain-lightning-mark.png) now appears only in the nav.
- Respects prefers-reduced-motion: users with that setting see static bolts,
  no flashing — important for accessibility and for anyone motion-sensitive
  in your presentation audience.
- Your four public/images/*.jpg are untouched; the dojo-laptop image stays wired
  into the "Time behind a laptop" section.

## Reduced-motion / performance

Every animated component checks useReducedMotion() and falls back to a static
state. The hero strike fires once and cleans up its timers. Divider and CTA
strikes use `viewport={{ once: true }}` so they fire a single time when scrolled
into view rather than looping.
