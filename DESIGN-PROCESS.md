# Design System Build Process — Research to VS Code

A reusable workflow for building any component library / design system project, from initial research through a ready-to-open project folder.

---

## Step 1 — Research

- [ ] Browse 3-5 reference sites in the target design style (e.g. neobrutalism.dev, retroui.dev for neo-brutalist; Duolingo, Notion for playful/rounded)
- [ ] Note icon library candidates (Lucide, Heroicons, Phosphor, Tabler)
- [ ] Note font candidates (Google Fonts, Fontshare)
- [ ] Screenshot or bookmark anything genuinely inspiring — don't just rely on memory

## Step 2 — Wishlist

List every component/feature that COULD be included, no filtering yet:
- [ ] Button, Input, Card, Badge, Modal, Tabs, Accordion, Tooltip, Avatar, Checkbox, Radio, Select, Toast/Alert, Dropdown, Table, Pagination, Progress bar, Switch/Toggle

## Step 3 — Pick the Best (scope it down)

- [ ] Cut the wishlist to 6-8 components for v1 — the ones that prove the system works, not everything possible
- [ ] Confirm: framework (Vite + React + TS), styling (Tailwind), icons (Lucide), fonts (chosen pair), design style (chosen direction)
- [ ] Confirm: is this a personal project or a real client engagement? (Changes whether Phase 0 discovery questions apply)

## Step 4 — Write the PRD

Use the standard PRD format: overview, scope (in/out), success criteria, naming, sequencing. (See `09-folio-PRD.md` for the template already in use.)

## Step 5 — Package the Starter Project

- [ ] Scaffold with Vite (`npm create vite@latest`)
- [ ] Install Tailwind, icon library, Storybook
- [ ] Wire up token file with chosen colors/fonts
- [ ] Zip the folder (or just `cd` into it directly — zipping only needed if handing off to someone else)

## Step 6 — Open in VS Code

```bash
code .
```

## Step 7 — QA Checklist (before calling it done)

- [ ] WCAG AA contrast on every color pairing
- [ ] Full keyboard navigation
- [ ] Visible focus states
- [ ] Semantic HTML + ARIA where needed
- [ ] TypeScript prop types complete
- [ ] No console errors
- [ ] Responsive check
- [ ] Storybook docs for every component

## Step 8 — Client/Portfolio Demo Setup

- [ ] `npm run build-storybook`
- [ ] Deploy static build to Vercel/Netlify/Cloudflare Pages
- [ ] Share the live link
