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

### 2026-08-26 — Fixed: Accordion showing a thick blue line on every click
**Bug found:** Two issues compounding:
1. `a11y.css` had both `:focus-visible` AND a plain `:focus` rule — the `:focus` rule fires on every focus event including a mouse click, not just keyboard Tab navigation. That meant every click showed the ring, not just keyboard use.
2. The Accordion's outer wrapper has `overflow: hidden` (for its rounded corners), which visually clipped the outline+offset into a distorted thick line instead of a clean ring.

**Fix:**
- Removed the plain `:focus` rule from `a11y.css` entirely — only `:focus-visible` remains, which browsers correctly restrict to keyboard navigation only.
- Added a second class, `.folio-focusable-inset`, using an **inset** box-shadow instead of an outline — inset shadows paint inside the element's own box and are never clipped by an ancestor's `overflow: hidden`. Applied this to the Accordion's trigger buttons specifically, since it's the one component nested in a clipped container.
- Considered and rejected a JS `onFocus`/`onBlur` state approach — that would've reintroduced the exact same bug, since a mouse click also fires a native `focus` event; the CSS-only `:focus-visible` approach is the only correct way to distinguish keyboard vs. mouse.

**Result:** clicking an accordion item now just opens/closes cleanly with no stray blue line. Tabbing to it with a keyboard still shows a clean, unclipped focus ring — WCAG 2.4.7 still satisfied correctly.

### 2026-08-26 — Removed ThemeDock, reverted to plain dropdown
**Decided:** Removed the edge-docked slide-out theme picker (`ThemeDock.tsx`), reverted to the simple `<select>` dropdown in the nav bar, same as before that experiment.
**Why:** User's call to revert — the dock UI wasn't the right fit after seeing it built. Dropdown is simple, reliable, and fully accessible by default.

### 2026-08-26 — Accordion focus fix, take 2: Safari-specific quirk
**Still happening after first fix** — traced to a real Safari behavior difference: Safari shows a focus ring on plain button clicks, while Chrome/Firefox correctly suppress it for mouse and only show it for keyboard Tab navigation. The pure-CSS `:focus-visible` fix from before relies on the browser getting this right, and Safari doesn't.
**Real fix:** Stopped relying on the browser's own `:focus-visible` implementation entirely. Added a small `useIsKeyboardUser()` hook that tracks Tab key presses (→ keyboard mode) vs. mouse/touch (→ not keyboard mode) at the window level, and only shows the focus ring when both conditions are true: the button is focused AND the last interaction was a keyboard Tab. This behaves identically across Safari, Chrome, and Firefox since it no longer depends on any browser's built-in heuristic.

### 2026-08-26 — Accordion focus fix, take 3: actual root cause found
**Real cause, finally:** The button's inline style never set `outline: 'none'` as a baseline. Browsers apply their own default focus outline (Chrome and Safari both draw a blue ring) to any focused button automatically — my custom `boxShadow` ring was only ever being ADDED on top, never replacing the browser's own default, which was still showing regardless of my keyboard-detection logic. This is why neither the `:focus-visible` CSS fix nor the JS keyboard-tracking fix solved it — both were correctly controlling my custom ring, but the browser's own separate default outline was never disabled in the first place.
**Fix:** added `outline: 'none'` to the button's base style (always applied), so only the custom, keyboard-only inset box-shadow ring shows — never the browser's own default.

### 2026-08-26 — Button upgraded to full state coverage (reference: Taras Bakusevych button states pattern)
**Rebuilt `Button.tsx`** with:
- New props: `size` ('sm'/'md'/'lg'), `loading` (shows a spinning Loader2 icon + "Loading…" text, sets `aria-busy`), `disabled` (0.45 opacity, `cursor: not-allowed`, blocks onClick)
- New `variant`: added `'text'` (text-only, no background/border) alongside existing `'primary'`/`'secondary'`
- Real hover feedback via `filter: brightness(0.92)` instead of the old flat opacity change
- Keyboard-only focus ring (same `useIsKeyboardUser` pattern as Accordion) using a two-layer box-shadow (border-color ring + primary-color ring) for better visibility across all 9 themes
- Added `@keyframes folio-spin` to `tokens.css` for the loading spinner rotation

**Updated App.tsx's Button showcase card** to display 6 states side by side (Normal, Secondary, Text, Loading, Disabled, Small) instead of just two flat variants — matches the reference pattern of showing real interactive states, not just static examples.

**Next in this pass:** Input (add more type variety — search, textarea, password, etc.), then Modal, Tabs, Accordion, Checkbox, Alert.

### 2026-08-26 — Added Typography and Spacing Scale sections (reference: jerimybrown.com/lab.html)
**Reference:** A "Lab" page pattern showing the full design system in one scroll — typography specs, color tokens with real values, spacing scale, live components. 09 Folio's showcase page already did most of this; added the two missing pieces.

**Added `--text-xs` through `--text-hero` as a shared global type scale** in `tokens.css` — sizes are consistent across all 9 themes, only `--font-display`/`--font-body` (the actual typeface) changes per theme.

**New Typography section:** shows Hero Title through Body/Small text, each rendered live using the active theme's real font, with its exact size + weight printed alongside it — same pattern as the reference site.

**New Spacing Scale section:** visual bars sized from `--space-1` through `--space-6`, labeled xs–2xl, showing the actual token value next to each bar.

**Colors section upgraded — now technically correct, not just decorative:** built a `useLiveColor()` hook that reads the ACTUAL computed CSS variable value from the live DOM via `getComputedStyle()`, re-checked whenever the theme changes. This means the hex code shown next to each color swatch is never a hardcoded guess — it's always exactly what's really rendering for the current theme, guaranteed to stay correct even if theme files are edited later.

**Confirmed all of this follows the active theme automatically** — no per-theme duplication needed, since everything reads from CSS custom properties (`var(--font-display)`, `var(--color-primary)`, etc.) rather than hardcoded values.

### 2026-08-26 — Expanded to 18 themes: light + dark pair for all 9
**Decided:** After weighing the tradeoff twice (maintenance cost vs. completeness), final call was to build full light/dark pairs for all 9 themes — 18 total.

**Architecture:** Each theme now has two files instead of one — `<name>-light.css` and `<name>-dark.css`, each using `[data-theme='<name>-light']` / `[data-theme='<name>-dark']` selectors. `App.tsx` tracks the base theme (dropdown, still 9 options) and mode (new Sun/Moon toggle button) as separate state, combined into the actual active theme string. No component code needed to change — they were already theme-agnostic, reading only CSS variables.

**Generation approach:** Wrote a Python script that generates all 18 theme token sets programmatically (rather than hand-crafting each), keeping each theme's characteristic hue/personality but inverting for light vs. dark backgrounds, then running the same WCAG contrast audit + auto-fix loop used earlier on all 18 before writing any files. **All 18 passed WCAG AA on generation.**

**UI change:** added a Sun/Moon toggle button next to the theme dropdown in the nav — click to flip the current theme between its light and dark variant.

**Note:** this reverses the earlier "stay at 9" decision from earlier tonight — noting that explicitly since it directly contradicts a prior logged decision. This was a deliberate, informed choice made after the tradeoff was explained twice, not an oversight.

### 2026-08-26 — Added Slider component (11th) and Button click sound
**Built `Slider.tsx`:** a real `<input type="range">` styled with a live-filling track (gradient stops at the current value's percent, redrawn on every change) and a custom thumb (styled via `::-webkit-slider-thumb`/`::-moz-range-thumb` in `tokens.css`, since pseudo-elements can't be styled inline). Uses `useId()` for a real connected label, keyboard-operable natively (range inputs support arrow keys by default). This brings the library to 11 components.

**Added button click sound:** `src/utils/playClickSound.ts` — a short, synthesized "tick" using the Web Audio API directly (a sine wave sweeping 880Hz→440Hz over 60ms, very quiet at 6% gain). No audio file to host or load. Wired into `Button.tsx`'s onClick, fires on every non-disabled click.

**Accessibility note, worth flagging honestly:** sound is a nice-to-have enhancement here, not a required signal — every button already has full visual feedback (hover, press, focus states) independent of the sound, so nothing relies on audio alone. Still worth adding a global mute toggle in a future pass, since some users find click sounds genuinely annoying regardless of volume; noting this as a known gap, not shipping it silently as "done."

### 2026-08-26 — Swapped Warm Organic Minimalism for Blueprint
**Decided:** Removed Warm Organic Minimalism, added Blueprint (light + dark variants, WCAG-verified) in its place — same 9-theme count, no net change in total.
**Why Warm Organic was the one to go:** it was never part of the original researched industry-standard list — it was added purely to round the count to 9 for the "09" branding tie-in. Blueprint is a more deliberate, personally-requested addition, so swapping made the set more honest.
**Blueprint character:** architectural drafting look — light mode is white "drafting paper" with navy line-art, dark mode is the classic navy blueprint with white line-art. Both use Space Mono/IBM Plex Mono for that technical, measured feel.

### 2026-08-26 — Project cleanup pass
**Removed unused default Vite scaffold files**, confirmed via grep that nothing in the codebase referenced them before deleting:
- `src/App.css`, `src/index.css` — default Vite starter styles, superseded entirely by `tokens.css`
- `src/assets/react.svg`, `src/assets/vite.svg` — default template logos, never used
- `src/assets/hero.png` — unused leftover asset
- `public/icons.svg` — unused

**Verified `main.tsx` only imports what's actually used** (`tokens.css`, `a11y.css`) — no broken references after the cleanup.

**Final project state:** 11 components, 18 themes (9 base × light/dark), full WCAG AA verification, no dead files. Ready to move on to Storybook setup / npm packaging / deployment as the next phase, per the original PRD.

### 2026-08-26 — Full redesign: bento grid layout (own design, not a copy of the reference)
**Rewrote App.tsx entirely** — moved from a uniform 2-column card grid to a real bento layout: a 4-column CSS grid where tiles span different widths/heights (1-2 columns, 1-2 rows) instead of everything being the same size. Big hero tile, medium tiles for components, small tiles for compact ones (Checkbox, Select, Modal trigger).

**Added a new kind of tile — a "stock ticker" style example** (`StatRow` component) showing fake dashboard metrics with up/down trend arrows, colored using `var(--color-success)` / `var(--color-danger)` — the actual theme tokens, not hardcoded red/green. This proves the token system can hold real, varied content beyond just component demos, and the colors still correctly follow whichever theme/mode is active.

**Kept the substance from the earlier "Lab page" reference** (typography specs, live color tokens via `getComputedStyle`, spacing scale, real interactive components) but restructured entirely into the new bento layout — not a copy of that site's structure, a new design built on the same underlying idea (one page, everything documented and alive).

**Simplified the header** — removed the old separate nav bar in favor of a compact logo + theme dropdown + light/dark toggle row, since the bento grid itself now carries most of the visual weight.

### 2026-08-26 — Fixed bento grid overlap and clipped content
**Bug:** Used a fixed `gridAutoRows: '110px'` for the grid, plus `overflow: 'hidden'` on each tile. Any tile whose content needed more than 110px got clipped/squeezed instead of the row growing — causing overlap and cut-off content.
**Fix:** Changed to `gridAutoRows: 'minmax(120px, auto)'` — rows now grow to fit whatever content is tallest in that row, which CSS Grid handles natively without any JS. Also removed `overflow: hidden` from the Tile wrapper since it's no longer needed to contain overflow that shouldn't have been happening in the first place.
**Note on row-sharing behavior:** tiles sharing a row band will match that row's height (e.g., a short Button tile next to a taller Colors tile in the same row band will get a bit more padding). This is standard, expected CSS Grid behavior — true independent-height masonry isn't reliably supported cross-browser without an extra library — and it guarantees nothing overlaps or clips, which is the real requirement.

### 2026-08-26 — Full redesign #2: plain linear layout, no cards, no bento
**Decided:** Bento grid didn't land well — user found it confusing. Rebuilt again, much simpler this time: a single readable column (max-width 720px, closer to a document than a dashboard), sections separated by a small uppercase header and a thin rule, content flowing directly underneath — no bordered/shadowed card wrapping every item, no grid tiles.

**New pattern:** each component is shown as a `Row` — a label on the left, the live example + code snippet on the right, separated from the next row by a thin top border. This is much closer to how the actual reference site (jerimybrown.com/lab.html) really looks — plain content, not boxed cards.

**Structure, top to bottom:** Hero (plain text) → Live Example (stat lines) → Typography → Colors → Components (11, as flat rows) → Spacing Scale → Footer.

**Removed:** the `Tile` bento wrapper, the 4-column grid, and the `Card`-as-section-wrapper pattern entirely. `Card` still exists and is demoed as one of the 11 components, just no longer used to wrap every other section.

### 2026-08-26 — Fixed wasted whitespace in Card demo
**Bug:** The Card demo in the Components section was forced into a fixed 280px-wide wrapper, but its content ("Nested example" + one short line) didn't need that much width — leaving visible empty space on the right side of the card.
**Fix:** Changed the demo wrapper to `width: 'fit-content'` (with a 320px max cap) so the card only takes as much space as its content actually needs, instead of stretching to fill a fixed width. Also tightened Card's own default padding from 24px to 20px, slightly reducing internal empty space for short content generally.

### 2026-08-26 — Default view is now Expressive Minimalism, Dark mode
**Changed:** `mode` default state from `'light'` to `'dark'` — the page now opens directly into Expressive Minimalism's dark variant instead of light. Base theme default (`expressive-minimalism`) unchanged.
