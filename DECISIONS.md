# 09 Folio — Decisions Log

One file. Every real decision, dated, so future-you never has to re-research or re-decide something already settled.

---

### 2026-08-25 — Framework
**Decided:** Vite + React + TypeScript + Tailwind CSS + Storybook
**Why:** Matches existing stack across all other projects. No new framework to learn — proves design systems thinking, not framework-learning.

### 2026-08-25 — Design style
**Decided:** Playful/Rounded (bright, bouncy, friendly — Duolingo-adjacent)
**Rejected:** Neo-Brutalist (didn't like the look once mocked up)
**Why:** Needed to be visually distinct from all 5 other portfolio projects. This is the "different energy" one — SignalCard is soft/warm, this is bright/bouncy.

### 2026-08-25 — Icon library
**Decided:** Lucide (`lucide-react`)
**Why:** Clean, rounded line weight fits Playful/Rounded. Common React/Tailwind pairing. One clean npm install.

### 2026-08-25 — Fonts
**Decided:** Baloo 2 (headers) + Nunito (body) — both free on Google Fonts
**Why:** Baloo 2 is rounded/friendly for headlines, Nunito is a clean rounded sans for body text. Matches the playful direction.

### 2026-08-25 — Colors (locked)
```
primary:   #5B4CFF  (purple)
accent:    #FFD166  (yellow)
highlight: #FF6F91  (pink)
success:   #4ECDA0  (green)
surface:   #F5F3FF  (light lavender)
bg:        #FFF9F0  (warm cream)
ink:       #2B2640  (dark plum text)
```

### 2026-08-25 — Subdomain
**Decided:** `folio.09labs.dev`
**Why:** Matches the pattern already used for Kanso (`kanso.09labs.dev`) — keeps 09labs.dev as the main brand, subdomain per project.

### 2026-08-25 — Scope for v1
**Decided:** 6-8 components max — Button (done), Card, Badge, Input, Modal, Tabs, Accordion
**Why:** Fewer, well-crafted components beat 12+ mediocre ones for proving design systems skill.

### 2026-08-25 — Sequencing
**Decided:** Build after The Factory is finished. Do not start in parallel.
**Why:** Too many projects running at once has been a recurring pattern — finishing The Factory first, fully, before starting new build work here.

---

## How to use this file
Every time a real decision gets made — a color, a name, a scope cut — add a dated entry here, right when it happens. Never re-decide something already logged here without a good reason. If revisiting a past decision, add a new entry noting what changed and why, don't just overwrite the old one.

### 2026-08-25 — Theming architecture
**Decided:** Build components once, token-driven — support BOTH Playful/Rounded and Sci-Fi/HUD themes via a `data-theme` attribute switch, not locked to one style.
**Why:** Same component code, different token file = different look. Stronger case-study story ("built one system, two themes") than picking just one style. Practical too — undecided between the two, this lets both stay live.
**How:** `src/themes/playful.css` and `src/themes/scifi.css`, both scoped under `[data-theme='...']`. Set `data-theme` on a wrapping div to switch. See `App.tsx` for a working example with a toggle button.

### 2026-08-25 — Motion & interaction
**Decided:** Added hover, press, and focus states to Button, Card, and Input, plus a smooth 300ms transition when switching themes.
**Why:** Static components don't feel like a real product — hover/press feedback is basic UX polish expected from any real component library, and a snap-instant theme switch reads as broken rather than intentional.
**What was added:**
- Button: hover opacity + slight scale, press scale-down
- Card: hover lift (translateY) + border color shift
- Input: focus border color change + soft focus ring
- Theme switch: 300ms ease transition on background/color

### 2026-08-25 — Added third theme: Glassmorphism
**Decided:** Now supporting THREE themes on the same component system — Playful/Rounded, Sci-Fi/HUD, and Glassmorphism.
**Why:** Couldn't decide between Playful/Rounded and Glassmorphism after seeing both mockups — since the token architecture already supports swapping themes freely, added Glassmorphism as a third option instead of picking one.
**How:** `src/themes/glass.css` — purple/pink gradient background, translucent frosted panels via `--backdrop-blur: blur(18px)`, wired into Card component's `backdropFilter`. Theme switcher in App.tsx now cycles through all three.
**Note:** This is genuinely a strong story for the case study — "one component system, three completely different visual identities, swappable via token file" is a real, advanced design-systems pattern.

### 2026-08-25 — Theme switcher UI
**Decided:** Replaced the "click to cycle" button with a real dropdown (select element) labeled "Design style," listing all three themes by name.
**Why:** With three themes now, a dropdown is clearer UX than cycling one-at-a-time through a button — user can jump straight to the one they want to see.

### 2026-08-26 — Final component count locked at 10
**Decided:** Building 10 components total, not 6-8.
**Why:** Researched typical design system sizes — solo/portfolio projects commonly land at 6-10 components; 10 matches the "essential" set named across multiple design system guides (Button, Card, Input, Badge, Modal, Tabs, Checkbox/Radio, Select, Alert/Toast, Accordion).
**Final list:**
1. Button ✅
2. Card ✅
3. Input ✅
4. Badge
5. Modal
6. Tabs
7. Accordion
8. Checkbox/Radio
9. Select/Dropdown
10. Alert/Toast

### 2026-08-26 — Split into v1 (10) and v2 (25 total)
**Decided:** Ship v1 with 10 components first. v2 adds 15 more, bringing total to 25 — built over the following weeks, not all at once.
**Why:** Wanted a bigger, complete library eventually, but shipping 10 first keeps v1 achievable and avoids the "never finish" trap of trying to build 25 before ever having a working release.

**v1 (build now):** Button, Card, Input, Badge, Modal, Tabs, Accordion, Checkbox/Radio, Select, Alert/Toast

**v2 (next few weeks, after v1 ships):** Tooltip, Avatar, Progress bar, Switch/Toggle, Table, Pagination, Breadcrumb, Slider, Spinner/Loader, Divider, Skeleton loader, Chip/Tag, Stepper, File upload, Popover

### 2026-08-26 — Component 4/10: Badge built
**Built:** `src/components/Badge.tsx` — pill-shaped label with 3 variants (default, success, danger), colors pulled from tokens. Wired into `App.tsx` demo.
**Pattern followed:** Same as Button/Card/Input — no hardcoded colors, reads from `var(--color-...)`.
**Next:** Modal (component 5/10)

### 2026-08-26 — App.tsx rebuilt as a real showcase page
**Decided:** Replaced the loose stack of demo elements with a proper landing page layout — nav bar with theme selector, hero section, token swatch display, and a component grid showing all 4 built components in Card wrappers with visible code snippets.
**Why:** Original App.tsx was just components stacked with no context. This is now what folio.09labs.dev will actually look like — a real "front door" for the library, not a raw test page.
**Structure:** Nav → Hero (title, tagline, CTA buttons) → Tokens (color swatches) → Components (2x2 grid, each in a Card, showing usage code) → Footer

### 2026-08-26 — Component 5/10: Modal built
**Built:** `src/components/Modal.tsx` — overlay + centered dialog, close via X button or clicking outside, uses Lucide's X icon. Fully token-driven (background, border, radius, shadow all from theme variables).
**Wired into App.tsx:** New "Modal" card in the showcase grid with a real "Open modal" button that triggers it.
**Next:** Tabs (component 6/10)

### 2026-08-26 — Components 6-10/10 built: V1 COMPLETE
**Built:**
- `Tabs.tsx` — click-to-switch tabs, active tab underlined in primary color
- `Accordion.tsx` — expand/collapse sections with Lucide ChevronDown, rotates on open
- `Checkbox.tsx` — custom checkbox with Lucide Check icon, token-driven checked/unchecked states
- `Select.tsx` — native select styled with tokens
- `Alert.tsx` — info/success/warning variants, each with matching Lucide icon (Info, CheckCircle, AlertTriangle)

**All wired into App.tsx showcase grid.** Section label now reads "Components (10 / 10)".

**Milestone: v1 is functionally complete.** All 10 planned components built, token-driven, working across all 3 themes (Playful/Rounded, Sci-Fi/HUD, Glassmorphism).

**Remaining before calling v1 "done" for real:**
- [ ] Accessibility pass (keyboard nav, ARIA labels, focus states) on every component
- [ ] TypeScript prop cleanup/documentation
- [ ] Storybook setup
- [ ] npm packaging / install instructions
- [ ] Deploy to folio.09labs.dev
- [ ] Then: v2 (15 more components, per earlier decision)

### 2026-08-26 — Full accessibility (WCAG 2.1/2.2 AA) pass on all 10 components
**Decided:** Every component must meet real WCAG standards, not just look accessible. Went through each one individually.

**Global:** Added `src/a11y.css` with visible `:focus-visible` outlines (3px, primary color, 2px offset) applied via `.folio-focusable` class — WCAG 2.4.7 (Focus Visible) and 2.4.11.

**Button:** Added `disabled` state, `ariaLabel` prop for icon-only use, `aria-hidden` on decorative icons, real focus outline.

**Card:** Title changed from styled `<div>` to a real heading element (`<h3>` default, configurable) — screen readers can now navigate cards by heading.

**Input:** BIGGEST FIX — was placeholder-only, which fails WCAG 3.3.2 (placeholder is not a valid label). Now requires a real `label` prop, uses a proper `<label htmlFor>`, supports `hideLabel` for visual-only hiding (label still read by screen readers), added `aria-invalid`/`aria-describedby` + `role="alert"` error messaging.

**Modal:** Full rebuild — `role="dialog"`, `aria-modal="true"`, `aria-labelledby` tied to title, focus moves into modal on open, focus trap (Tab cycles within modal only), Escape key closes it, focus returns to the triggering element on close. This was the highest-risk component before the fix.

**Tabs:** Full WAI-ARIA Tabs pattern — `role="tablist"/"tab"/"tabpanel"`, `aria-selected`, `aria-controls`, roving `tabIndex`, arrow key navigation (Left/Right/Home/End) per the official pattern, not just click-only.

**Accordion:** Added `aria-expanded`, `aria-controls`, wrapped trigger in a heading (`<h4>`), connected panel via `aria-labelledby`.

**Checkbox:** BIGGEST FIX — was a styled `<span>` with onClick, completely inaccessible (not keyboard operable, no exposed checked state). Rebuilt with a real `<input type="checkbox">`, visually replaced but functionally present and focusable.

**Select:** Was already a native `<select>` (accessible by default) — added required `label` prop + `hideLabel` option.

**Alert:** Added `role="status"` (info/success) or `role="alert"` (warning) so screen readers actually announce it when it appears. Decorative icon marked `aria-hidden`.

**Badge:** No structural issue — decorative status label, left as-is. Contrast should still be spot-checked per theme/variant combo (see next task).

**Still to do:**
- [ ] Run each theme through a contrast checker (WCAG AA requires 4.5:1 normal text, 3:1 large text/UI) — Sci-Fi theme's thin borders and Glass theme's translucent surfaces are the ones most likely to need adjustment
- [ ] Manual screen reader pass (VoiceOver) on the full App.tsx page
- [ ] Update App.tsx demo usages that now require new props (Input `label`, Select `label`) — done for the showcase page, but note for any future consuming app

### 2026-08-26 — Added Blueprint and Writing themes (now 5 total)
**Built:**
- `src/themes/blueprint.css` — architectural drafting look: navy blue (#0B3D66) background, white line-art text/borders, sharp 2px corners (no rounding), monospace fonts (Space Mono/IBM Plex Mono), no shadows — technical drawing aesthetic.
- `src/themes/writing.css` — paper and ink manuscript feel: warm cream (#FBF7EF) background, dark ink text, serif fonts (Playfair Display/Lora), deep red accent (#A8402F), minimal borders — distinct from Kanso's zen-minimal by leaning more "typewriter/manuscript" than quiet/spacious.

**Wired into App.tsx** — theme dropdown now lists 5 options total: Playful/Rounded, Sci-Fi/HUD, Glassmorphism, Blueprint, Writing.

**Note:** 5 themes on one component system is genuinely a strong, advanced case-study claim — same 10 components, five completely different visual identities, all swappable via a single dropdown.

### 2026-08-26 — Glassmorphism restyled: neutral instead of purple/pink
**Decided:** Original Glass theme used a saturated purple-to-pink gradient — read as soft/playful rather than professional. Rebuilt with a neutral, Apple-style palette instead.
**Why:** User feedback — felt "girlish," wanted something closer to Apple/macOS-style frosted glass (Big Sur, visionOS reference), which uses cool neutral grays/whites with subtle blue tints, not saturated color gradients.
**New palette:** Light gray-to-white gradient background, white translucent surfaces (55% opacity, 20px blur), blue primary accent (#2B5AED — Apple system-blue adjacent), dark near-black text, SF Pro Display/Inter fonts.
**Note:** All components pull from `var(--color-text)` etc., so no component code needed to change — only the token file. This is exactly why the token architecture was worth building.

### 2026-08-26 — Added Garage theme (now 6 total)
**Built:** `src/themes/garage.css` — man-cave/workshop aesthetic. Dark warm charcoal-wood background (#1C1815), amber shop-light orange primary (#D97B29), brass/gold accent, warm off-white text like aged paper. Bebas Neue (condensed industrial signage font) for headings, Oswald for body. Hard offset drop-shadow on cards (0 4px 0px #000, no blur) instead of soft shadow — reads like a stamped metal plate.
**Why:** Personal touch — wanted 09 Folio to have a theme that feels like a genuine "man cave in the garage" space, distinct from every other more corporate/polished theme.
**Wired into App.tsx** — theme dropdown now has 6 options: Playful/Rounded, Sci-Fi/HUD, Glassmorphism, Blueprint, Writing, Garage.
**Fonts needed:** Bebas Neue + Oswald — both free on Google Fonts, need to add link tags to index.html alongside the others.

### 2026-08-26 — Added Wireframe theme (now 7 total) — a functional mode, not a 7th "vibe"
**Built:** `src/themes/wireframe.css` — pure grayscale, all outlines, no shadows, no fills, no accent color at all. All variants (primary/success/danger) collapse to the same neutral gray.
**Why this one is different:** Unlike the other six (which are aesthetic brand choices), Wireframe serves a distinct real-world purpose — the "low-fidelity structure mode" real design systems use for early layout review, before colors/branding are finalized. Worth including in the case study as a demonstration of a different design-systems capability, not just another skin.
**Note on scope:** This is genuinely the last theme being added for now — 7 is a lot for a portfolio piece, and further themes should wait until there's a specific reason, not just "one more idea."

### 2026-08-26 — Reached 9 themes total, tied to "09 Folio" branding
**Decided:** Locked at exactly 9 themes — a deliberate branding tie-in to "09" in the product name. Kept both Blueprint and Wireframe as required (Wireframe explicitly because it serves a different functional purpose, not just aesthetic).

**Added 2 new themes to reach 9, rather than discard the 5 already built:**
- `midnight.css` — clean, dark developer-tool aesthetic (Linear/Vercel/Raycast reference), indigo-violet primary, minimal, no visual noise
- `aurora.css` — soft gradient-mesh background trend (Stripe marketing-site reference), purple/cyan/mint blend, frosted translucent cards

**Final 9, locked:**
1. Playful / Rounded
2. Sci-Fi / HUD
3. Glassmorphism (Apple-style, neutral)
4. Writing
5. Garage
6. Blueprint
7. Wireframe
8. Midnight
9. Aurora

**This is the final theme count.** No more themes added without a specific new reason — 9 was the deliberate target tied to the product name, and it's been reached.

### 2026-08-26 — Real WCAG contrast audit run + fixed, all 9 themes now pass AA
**What I did:** Actually computed WCAG contrast ratios (relative luminance formula, not guessing) for every theme's text/muted-text/border colors against their backgrounds, and for button text against primary color.

**Found and fixed a real code bug:** `Button.tsx` and `Checkbox.tsx` used `var(--color-bg)` as a foreground/text color. This silently breaks on Glass and Aurora themes, where `--color-bg` is a `linear-gradient()` — CSS `color` cannot be a gradient. Fixed by adding a new, always-solid `--color-on-primary` token to all 9 themes, and updating both components to use it instead.

**Contrast failures found and fixed (before → after, all now pass):**
- Muted text failing 4.5:1 on Playful, Writing, Wireframe — darkened each to the minimum passing value
- Borders failing 3:1 on ALL 9 themes — every theme's border was too subtle/low-contrast; adjusted each to the minimum passing value while staying within that theme's palette
- Glass button text/primary contrast (4.30, just under 4.5) — resolved by the new `--color-on-primary` token

**Final verified result: every one of the 9 themes now passes WCAG AA** on: body text vs surface, muted text vs surface, border vs surface (SC 1.4.11 non-text contrast), and button/checkmark foreground vs primary background.

**What's still manual, not computable:** actual screen reader testing (VoiceOver), and visual confirmation that nothing looks broken after these color shifts — worth a real click-through before calling this fully done.

### 2026-08-26 — FULL THEME REPLACEMENT: switched to researched industry-standard 9
**Decided:** Replaced all 9 original themes (Playful, Sci-Fi, Glass, Blueprint, Writing, Garage, Wireframe, Midnight, Aurora) with 9 themes matching a researched industry-standard category list, to align with what's actually documented as current design trends rather than personal invented names.

**Kept:** Glassmorphism (already matched a real category — kept and reused the already-fixed Apple-neutral version).

**New 9, final:**
1. **Expressive Minimalism** — clean, bold, professional (portfolios, SaaS)
2. **Swiss Industrial** — grid, strong type, sharp lines (dev tools, dashboards)
3. **Soft Spatial UI** — layered cards, depth, gentle shadows (AI apps, productivity)
4. **Neo-Brutalism** — thick borders, loud colors, hard shadows (creative brands) — included despite earlier personal rejection of the style, since it's a real documented trend and the library should offer it as an option even if not the personal favorite
5. **Editorial** — magazine layout, large serif headlines (storytelling) — this was 09 Folio's ORIGINAL planned direction from the very first PRD, now actually built
6. **Glassmorphism** — transparent, blurred, Apple-neutral (kept from before)
7. **Material 3 Expressive** — Google's current Material Design language, colorful containers, large controls (accessible mobile products)
8. **Retro-Futurism** — digital grids, technical HUD graphics (gaming, AI, experimental) — evolved from the old Sci-Fi/HUD theme, same visual family
9. **Warm Organic Minimalism** — earthy, calming tones — added as the 9th to preserve the "09" branding tie-in, chosen for its natural complement to the accessibility focus

**Full WCAG AA contrast audit run on all 9 new themes** (same relative-luminance methodology as before). Found and fixed 5 real failures: Soft Spatial and Neo-Brutalism's primary colors were too light for their required on-primary text contrast; Editorial and Warm Organic's borders were too subtle; Warm Organic's primary also needed darkening. All fixes computed to exact minimum-passing values, then re-verified. **All 9 now pass WCAG AA.**

**App.tsx updated:** all imports, the THEMES array, and the default selected theme (now 'expressive-minimalism') all updated to match.

### 2026-08-26 — Confirmed: staying at 9 themes, not expanding to 18
**Decided:** Considered merging the old 9 (pre-replacement) with the new researched 9 to make 18 total. Decided against it — staying at 9.
**Why:** The replacement to the researched industry-standard set was a deliberate upgrade, not something to walk back. 18 themes doubles ongoing maintenance (WCAG audits, docs, screenshots) for no real portfolio benefit — a focused, well-verified 9 reads stronger to a hiring manager than a sprawling 18. This is the final theme count.

### 2026-08-26 — Replaced dropdown with a docked, slide-out theme picker
**Built:** `src/components/ThemeDock.tsx` — a floating panel docked to the right edge, vertically centered. Collapsed state shows just a small curved tab (border-radius 999px on the left side, fully pill-rounded, not a rectangle) with two thin vertical bars as a visual hint that something's hidden there. Clicking it slides a wider panel open, revealing all 9 themes as rows — each row shows 5 overlapping color circles (a real palette preview pulled from that theme's actual colors) plus the theme name. Clicking a row switches the theme immediately; the active theme is outlined.

**Interaction details:**
- Slides open/closed via CSS width + opacity transition (280ms)
- Closes on: clicking the tab again, clicking outside the panel, or pressing Escape (focus returns to the tab button)
- Fully keyboard accessible: `role="listbox"`/`role="option"`, `aria-selected` on active theme, `aria-expanded`/`aria-controls` on the toggle, decorative color circles marked `aria-hidden`

**Wired into App.tsx:** removed the old `<select>` dropdown from the nav (replaced with a small hint text pointing to the dock), added `<ThemeDock>` as a fixed-position element outside the main content flow.

**Why:** More delightful and discoverable than a plain dropdown — the peek-out tab invites curiosity ("what's this?"), and seeing the actual color palette per theme (not just a text label) is more informative before committing to switch.
