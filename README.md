# 09 Folio

A playful, rounded component library and design system — built to prove the bridge between design and engineering.

## Stack
- Vite + React + TypeScript
- Tailwind CSS
- Lucide icons (`lucide-react`)
- Fonts: Baloo 2 (display) + Nunito (body) — add via Google Fonts link in `index.html`

## Getting started
```bash
npm install
npm run dev
```

## What's here
- `src/tokens.css` — the full design token system (colors, type, spacing, radius)
- `src/components/Button.tsx` — first working component, shows the pattern to follow for the rest

## Next steps
1. Add Google Fonts link (Baloo 2 + Nunito) to `index.html`
2. Build out remaining components: Card, Badge, Input, Modal, Tabs, Accordion
3. Add Storybook: `npx storybook@latest init`
4. Accessibility pass on each component as it's built
5. Deploy Storybook build for a shareable demo link
