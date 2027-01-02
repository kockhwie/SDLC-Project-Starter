---
version: alpha
name: Software Project Delivery Guide
description: Existing visual design system for the static multi-page Software Project Delivery Guide, built on Bootstrap 5.3.3 with custom teal, navy, and warm-paper CSS variables.
---

# Software Project Delivery Guide — DESIGN.md

## Overview

The **Software Project Delivery Guide** is a calm, editorial, utilitarian reference site for software teams, project managers, and newcomers. It prioritizes clarity, readability, and structured scanning over visual ornament.

- **Stack:** Static HTML pages styled with Bootstrap 5.3.3 (loaded from jsDelivr CDN) and layered custom stylesheets: `@assets/guide.css` (global tokens, navigation, layout, phase palette), `@assets/role-guide.css` (interactive role guide, matrix, modal, mobile dock), `@assets/document-library.css` (searchable document library on `documents.html`), `@assets/term-guides.css` (methodology term guides), plus one small inline `<style>` block in `@ai-playbook.html`.
- **Theme mode:** Light mode only. There is no dark-mode toggle or `prefers-color-scheme: dark` theme. Dark surfaces are used selectively for contrast (`--navy` navigation bar and the `.panel-dark` promo panel on the overview page).
- **Visual character:** Warm off-white paper canvas (`#f6f7f4`), crisp white cards with thin cool-gray hairline borders (`#d7dfdf`), deep teal primary actions (`#126e62`), dark slate-navy navigation (`#1c3039`), and five color-coded lifecycle phases (Understand, Define, Design, Build, Release).

## Colors

The palette anchors on a warm neutral paper canvas with high-contrast slate ink, a deep teal primary accent, a dark navy chrome bar, an amber-gold focus/indicator accent, and five soft-tinted phase palettes.

- **Primary (`#126e62` / hover `#0c4e47`):** Brand mark accent, primary buttons, active tabs/phase-map buttons (when not phase-specific), links, focus border on inputs, and timeline dots.
- **Secondary (`#1c3039`):** Sticky top navigation bar background, active role selection pills, dark feature panel (`.panel-dark`), and active library phase filters.
- **Tertiary / Warning-Focus (`#b96f19` / `#c2791e` / `#e9a34b`):** Keyboard focus outlines (`#c2791e` globally, `#b96f19` in document library) and the active navigation underline (`#e9a34b`).
- **Neutral canvas & ink:** Warm paper background (`#f6f7f4`), pure white card surface (`#ffffff`), primary ink (`#17232c`), muted body text (`#53636d`), and hairline border (`#d7dfdf`).
- **Phase palettes (1–5):** Each lifecycle phase defines four coordinated tokens: solid accent, soft background tint, border line, and high-contrast ink (`#176b87` Understand, `#704b98` Define, `#4258a5` Design, `#95570c` Build, `#147363` Release).
- **Notice / Callout warning:** Soft cream background (`#fff8e8`), warm tan border (`#ead7ad`), dark umber text (`#514322`).

### Accessibility (WCAG Contrast Check)

All audited text-on-surface combinations meet **WCAG AA (≥ 4.5:1)**:
- Primary ink `#17232c` on paper `#f6f7f4`: **14.87:1**
- Muted `#53636d` on white `#ffffff` / paper `#f6f7f4` / soft `#e4f0ed`: **6.23:1** / **5.79:1** / **5.33:1**
- Primary `#126e62` on white (and white on `#126e62`): **6.12:1**
- Nav link `#b9c8cd` on navy `#1c3039`: **7.97:1**; active underline `#e9a34b` on navy: **6.40:1**
- All five phase ink-on-soft pairs range from **7.12:1** to **8.79:1**; white on solid phase colors ranges from **5.73:1** to **6.67:1**.
- Focus indicator `#c2791e` on white (**3.47:1**) and `#b96f19` on paper (**3.65:1**) meet **WCAG AA non-text UI contrast (≥ 3.0:1)**.

```yaml
colors:
  primary: "#126e62"
  primary-dark: "#0c4e47"
  primary-hover-link: "#094039"
  on-primary: "#ffffff"
  secondary: "#1c3039"
  on-secondary: "#ffffff"
  on-secondary-muted: "#d9e3e5"
  on-nav-muted: "#b9c8cd"
  tertiary: "#b96f19"
  focus-ring: "#c2791e"
  nav-indicator: "#e9a34b"
  neutral: "#f6f7f4"
  surface: "#ffffff"
  surface-subtle: "#f3f6f5"
  surface-soft: "#e4f0ed"
  surface-soft-alt: "#e6efec"
  surface-info: "#e9eff4"
  on-surface: "#17232c"
  on-surface-muted: "#53636d"
  notice-bg: "#fff8e8"
  notice-text: "#514322"
  phase-1: "#176b87"
  phase-1-soft: "#e8f3f7"
  phase-1-ink: "#164f64"
  phase-2: "#704b98"
  phase-2-soft: "#f1ebf7"
  phase-2-ink: "#50336f"
  phase-3: "#4258a5"
  phase-3-soft: "#edf0fa"
  phase-3-ink: "#34467f"
  phase-4: "#95570c"
  phase-4-soft: "#fbf1e3"
  phase-4-ink: "#754408"
  phase-5: "#147363"
  phase-5-soft: "#e7f3ef"
  phase-5-ink: "#105a4e"
  role-lead-dark: "#273849"
  role-support-bg: "#e5f1ec"
  role-support-ink: "#19483f"
  matrix-lead-bg: "#e8e2f6"
  matrix-lead-ink: "#43267f"
  matrix-support-bg: "#e6ecee"
  matrix-support-ink: "#374b53"
  phase-all-bg: "#eef2f2"
  phase-all-ink: "#34444a"
```

## Typography

The site uses the native system sans-serif stack for fast loading and high readability, paired with **Georgia** sparingly for editorial numerals and the navbar brand mark, and a native monospace stack for copyable templates and AI prompts.

- **Body & UI:** `system-ui, -apple-system, "Segoe UI", sans-serif` at `16px` (`1rem`) with `1.6` line height.
- **Display & Headings:** Tight negative tracking (`-0.035em`) and compact line heights (`1.12`–`1.25`). The final cascade in `@assets/guide.css` normalizes `h1` on `.page-heading` and `.hero` to `clamp(2rem, 8vw, 2.5rem)` (`32px`–`40px`).
- **Editorial Serif Accents:** `Georgia, serif` is used solely for `.brand-mark` (`P`) and `.phase-number` (`1`–`5` on `phases.html`).
- **Monospace:** `ui-monospace, SFMono-Regular, Consolas, monospace` for modal template previews (`#mb`) and AI prompt boxes (`.prompt-box`).
- **Eyebrows & Tags:** Uppercase `0.78rem` (`12.48px`), weight `750`, tracking `0.09em` for section eyebrows; `0.72rem` (`11.52px`) for compact badges.

```yaml
typography:
  headline-lg:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 40px
    fontWeight: 720
    lineHeight: 1.12
    letterSpacing: -0.035em
  headline-md:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 28.8px
    fontWeight: 600
    lineHeight: 1.22
    letterSpacing: -0.035em
  headline-sm:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 19.2px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.035em
  heading-xs:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.35
  brand-mark:
    fontFamily: "Georgia, serif"
    fontSize: 17.6px
    fontWeight: 750
    lineHeight: 1
    letterSpacing: -0.025em
  phase-number:
    fontFamily: "Georgia, serif"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.1
  body-lg:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 16.8px
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 14.4px
    fontWeight: 400
    lineHeight: 1.5
  label-eyebrow:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 12.48px
    fontWeight: 750
    lineHeight: 1.2
    letterSpacing: 0.09em
  label-md:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 14.72px
    fontWeight: 400
    lineHeight: 1.4
  label-sm:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 11.52px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0.01em
  code-block:
    fontFamily: "ui-monospace, SFMono-Regular, Consolas, monospace"
    fontSize: 14.72px
    fontWeight: 400
    lineHeight: 1.55
```

## Layout

Pages use Bootstrap's centered `.container-xl` wrapper (max-width `1320px` at `>=1400px`) with a sticky top navigation bar (`min-height: 4rem`) and a single-row footer.

- **Spacing scale:** Defined in `@assets/guide.css` as `--space-1` (`0.25rem` / `4px`) through `--space-7` (`3rem` / `48px`), with semantic aliases `--pad: var(--space-5)` (`24px`) for card/section padding and `--gap: var(--space-6)` (`32px`) for section rhythm.
- **Bootstrap grid override:** Inside `body main .row`, gutters are unified to `var(--space-4)` (`16px`) horizontally and vertically.
- **Component grids:**
  - `.phase-strip`: 5 equal columns on desktop (`repeat(5, 1fr)`), collapsing to 2 columns on `<=767.98px` with the 5th item spanning both columns.
  - `.phase-map`: 6 equal columns (`repeat(6, minmax(110px, 1fr))`), collapsing to 2 columns on `<=760px`.
  - `.work-grid`: responsive auto-fit grid (`repeat(auto-fit, minmax(min(100%, 300px), 1fr))`), single column on `<=760px`.
  - `.term-grid`: 2 equal columns, collapsing to 1 column on `<=700px`.
  - `.library-controls`: `minmax(0, 1fr) minmax(16rem, 0.72fr)`, collapsing to 1 column on `<=760px`.
- **Responsive breakpoints actually used across stylesheets:**
  - `>=1200px` / `<=1199.98px`: Desktop horizontal nav vs. collapsed hamburger nav (`navbar-expand-xl`).
  - `<=767.98px` (Bootstrap `md`): Phase strip, closing band stack, hero spacing, non-sticky mobile nav.
  - `<=760px`: Role guide mobile layout (fixed bottom `.role-dock`, cardified `.dt` tables, single-column grids).
  - `<=700px`: Term guides 2-column to 1-column switch.
  - `<=575.98px` (Bootstrap `sm`): Compact prompt-box and panel padding in `@ai-playbook.html`.
  - `<=390px` / `<=380px`: Tighter navbar brand/toggler sizing and owner row stacking.

```yaml
spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 24px
  space-6: 32px
  space-7: 48px
  pad: 24px
  gap: 32px
  sm:
    gutter: 16px
    pad: 16px
  lg:
    gutter: 16px
    pad: 24px
    nav-height: 64px
```

## Elevation & Depth

Visual hierarchy relies on **flat tonal layering and hairline borders** rather than drop shadows.

- **Default surfaces:** Cards, panels, notices, and tables sit on `#ffffff` (or phase-soft tints) bordered by `1px solid #d7dfdf` over the `#f6f7f4` paper canvas.
- **Sticky chrome:** Top navigation (`z-index: 1000`) separates from content by dark navy color contrast (`#1c3039`) with zero border or shadow.
- **Elevated exceptions (only three shadows exist in the codebase):**
  - Modal dialog (`#modal`): `box-shadow: 0 18px 55px rgba(15, 35, 44, 0.25)` with backdrop `rgba(15, 35, 44, 0.55)`.
  - Mobile role dock (`.role-dock` at `<=760px`): `box-shadow: 0 -5px 18px rgba(28, 48, 57, 0.08)`.
  - Form input focus ring: `box-shadow: 0 0 0 0.2rem rgba(18, 110, 98, 0.18)`.

## Shapes

The final normalization block in `@assets/guide.css` standardizes almost all rectangular cards, panels, modals, buttons, inputs, and phase buttons to a single moderate corner radius (`--radius: 0.5rem` / `8px`).

- **Standard radius (`8px`):** Cards (`.info-card`, `.panel`, `.phase-card`, `.decision-card`, `.content-panel`, `.notice`, `.result-box`, `.callout`, `.closing-band`, `.role-chooser`, `.guide-controls`, `.guide-section`, `.phase-summary`, `.gate-card`), buttons, inputs, `.brand-mark`, `.phase-strip a`, and `#modal`.
- **Small radius (`4px`–`5.6px`):** Legacy un-normalized rules in `@assets/document-library.css` (`.document-phase`, `.document-set-tag` at `4px`; filter buttons/search at `5.6px`) and `@assets/term-guides.css` (`.term-card` at `5.6px`, `.term-node` at `4px`).
- **Pill radius (`9999px`):** `.pill` and `.matrix-mark`.
- **Sharp (`0px`):** `.badge.doc-status` (`border-radius: 0rem`) to visually distinguish document status tags (`Draft`, `New`, `Update`) from rounded phase badges.

```yaml
rounded:
  none: 0px
  xs: 4px
  sm: 5.6px
  md: 8px
  full: 9999px
```

## Motion & Micro-interaction

Motion is restrained, functional, and strictly respects `prefers-reduced-motion`.

- **Navigation underline:** Hovering or activating a `.nav-link` animates its `#e9a34b` indicator bar via `transform: scaleX(0)` → `scaleX(1)` on desktop (`scaleY` on mobile drawer) in `250ms ease`, with text color transitioning in `200ms`.
- **Cross-document view transition:** When `prefers-reduced-motion: no-preference`, `@view-transition { navigation: auto; }` glides the active nav marker (`view-transition-name: nav-marker`) between pages.
- **Reduced motion:** Globally disables `scroll-behavior` and CSS `transition` under `@media (prefers-reduced-motion: reduce)`.
- **No decorative loops:** Only state-change transitions and native scroll behavior (`scroll-margin-top: 5rem`–`6rem` for sticky-nav anchor offsets) are used.

```yaml
motion:
  nav-color:
    duration: 200ms
    delay: 0ms
    timingFunction: ease
  nav-indicator:
    duration: 250ms
    delay: 0ms
    timingFunction: ease
```

## Voice & Content Strategy

- **Tone of voice:** Practical, direct, calm, and plain-language. Explains tradeoffs honestly rather than claiming one methodology is universally best.
- **Capitalization:** Sentence case across headings, eyebrows, buttons, labels, and navigation items. Proper nouns and standard acronyms (`SDLC`, `SRS`, `FSD`, `HLD`, `ADR`, `ERD`, `UAT`, `M1`–`M5`, `WIP`) keep standard casing.
- **Terminology:** Consistently uses the five canonical phases (`Understand`, `Define`, `Design`, `Build`, `Release`) and milestones (`M1`–`M5`). Distinguishes **lifecycle** (work to cover), **rigor** (evidence needed), and **rhythm** (how work flows).
- **Button and action labels:** Action-oriented verb phrases naming the destination or outcome (e.g., "Find a starting approach", "Explore the five phases", "Open the approach guide", "Get template").
- **Status tags:** Short single-word labels — `Draft` (working input), `New` and `Update` (outputs), `Approved · DEC-001` (decision pills).
- **Empty & helper states:** Document library live count uses `aria-live="polite"`; empty search results use muted copy explaining no match rather than raw error text.

## Components

Recurring UI patterns are built by layering custom classes over Bootstrap 5.3.3 primitives.

- **Navigation Bar (`nav.site-nav`):** Sticky `#1c3039` bar (`min-height: 4rem`) rendered by `@assets/nav.js`. Features the inverted white `.brand-mark` (`P` in Georgia serif), single-row nowrap links with `#b9c8cd` muted text, white hover/active text, and the `#e9a34b` sliding bottom bar (vertical left bar when collapsed below `1200px`).
- **Buttons (`.btn`):**
  - `.btn-primary`: `#126e62` fill and border, white text; hovers/activates to `#0c4e47`.
  - `.btn-outline-secondary`: `#17232c` text, `#829196` border; hovers to solid `#1c3039` fill.
  - `.btn-light`: Used on `.panel-dark` surfaces.
  - `.role-pills button`, `.view-tabs button`, `.library-set-options button`: White pill/tab controls with `#b8c6c7` or `#d7dfdf` border; selected state uses `#1c3039` (roles, library phases) or `#126e62`/`#0c4e47` (view tabs, document set).
- **Cards & Panels:**
  - `.info-card`, `.panel`, `.decision-card`, `.content-panel`, `.guide-section`: White surface, `1px solid #d7dfdf`, `8px` radius, `24px` padding.
  - `.panel-dark`: `#1c3039` fill with white heading and `#d9e3e5` body copy.
  - `.phase-card` (on `phases.html`): Uses its phase's `--phase-N-soft` background, `--phase-N-line` border, and `--phase-N-ink` heading/number.
  - `.callout`: Compact white rule card with `.callout-label` eyebrow.
  - `.closing-band`: Flex row banner on `#e6efec` with `#c7d9d4` border and right-aligned CTA (stacks vertically below `767.98px`).
  - `.notice`: Cream warning/guidance callout (`#fff8e8` bg, `#ead7ad` border, `#514322` text).
- **Badges, Pills & Status Tags:**
  - `.pill`: Rounded full (`9999px`) eyebrow badge on `#f6fbf9` with `#b8ceca` border and `#0c4e47` text.
  - `.badge.doc-status`: Sharp (`0px` radius) white tag with `#536a7d` border and `#273849` text.
  - `.badge.b0`–`.b4` / `.document-phase.phase-1`–`5`: Color-coded milestone/phase chips.
  - `.role-badge.L` / `.role-badge.S` (inside `.work-grid h3`): Currently both styled dark slate (`#273849`) with white text, overriding the earlier teal/soft `.role-level` classes.
- **Forms & Inputs:** `.form-control`, `.form-select`, and `.library-search input` have minimum height `2.7rem`–`2.9rem`, `#adbabc` (or `#d7dfdf`) border, and teal focus border + soft ring (`rgba(18, 110, 98, 0.18)`).
- **Tables (`.guide-table`, `.term-table`, `.guide-table-wrap`):** White background, `#d7dfdf` cell borders, `#0c4e47` (or `#eaf2ef` header fill in role guide) column headers, top-aligned cells. On mobile (`<=760px`), `.guide-section .dt` tables convert into stacked bordered cards.
- **Modal (`#modal`):** Native `<dialog>` (`width: min(620px, 94vw)`, `max-height: 88vh`), `8px` radius, elevated shadow, monospace `#mb` preview box (`#f3f6f5` fill).
- **Mobile Role Dock (`.role-dock`):** Hidden on desktop; fixed to viewport bottom at `<=760px` with safe-area-inset padding and subtle upward shadow.

```yaml
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: 12px
  button-primary-hover:
    backgroundColor: "{colors.primary-dark}"
    textColor: "{colors.on-primary}"
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 12px
  button-outline-hover:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
  card-default:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.pad}"
  card-dark:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    rounded: "{rounded.md}"
    padding: "{spacing.pad}"
  card-dark-body:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary-muted}"
    rounded: "{rounded.md}"
    padding: "{spacing.pad}"
  notice-box:
    backgroundColor: "{colors.notice-bg}"
    textColor: "{colors.notice-text}"
    rounded: "{rounded.md}"
    padding: "{spacing.pad}"
  pill-default:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.primary-dark}"
    rounded: "{rounded.full}"
    padding: 4px
  badge-doc-status:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.role-lead-dark}"
    rounded: "{rounded.none}"
    padding: 4px
  input-default:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    height: 46.4px
  nav-bar:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-nav-muted}"
    height: 64px
  nav-link-active:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
  nav-indicator-bar:
    backgroundColor: "{colors.nav-indicator}"
    height: 3px
  nav-brand-mark:
    backgroundColor: "{colors.on-secondary}"
    textColor: "{colors.secondary}"
    rounded: "{rounded.md}"
    size: 32px
  link-default:
    textColor: "{colors.primary-dark}"
  link-hover:
    textColor: "{colors.primary-hover-link}"
  page-surface:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
  page-text-muted:
    textColor: "{colors.on-surface-muted}"
  card-soft:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.pad}"
  closing-band:
    backgroundColor: "{colors.surface-soft-alt}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.pad}"
  info-memory-line:
    backgroundColor: "{colors.surface-info}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.pad}"
  focus-outline:
    backgroundColor: "{colors.focus-ring}"
  phase-card-1:
    backgroundColor: "{colors.phase-1-soft}"
    textColor: "{colors.phase-1-ink}"
    rounded: "{rounded.md}"
    padding: "{spacing.pad}"
  phase-badge-1:
    backgroundColor: "{colors.phase-1}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.xs}"
  phase-card-2:
    backgroundColor: "{colors.phase-2-soft}"
    textColor: "{colors.phase-2-ink}"
    rounded: "{rounded.md}"
    padding: "{spacing.pad}"
  phase-badge-2:
    backgroundColor: "{colors.phase-2}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.xs}"
  phase-card-3:
    backgroundColor: "{colors.phase-3-soft}"
    textColor: "{colors.phase-3-ink}"
    rounded: "{rounded.md}"
    padding: "{spacing.pad}"
  phase-badge-3:
    backgroundColor: "{colors.phase-3}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.xs}"
  phase-card-4:
    backgroundColor: "{colors.phase-4-soft}"
    textColor: "{colors.phase-4-ink}"
    rounded: "{rounded.md}"
    padding: "{spacing.pad}"
  phase-badge-4:
    backgroundColor: "{colors.phase-4}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.xs}"
  phase-card-5:
    backgroundColor: "{colors.phase-5-soft}"
    textColor: "{colors.phase-5-ink}"
    rounded: "{rounded.md}"
    padding: "{spacing.pad}"
  phase-badge-5:
    backgroundColor: "{colors.phase-5}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.xs}"
  phase-all-button:
    backgroundColor: "{colors.phase-all-bg}"
    textColor: "{colors.phase-all-ink}"
    rounded: "{rounded.md}"
  role-level-lead:
    backgroundColor: "{colors.phase-5}"
    textColor: "{colors.on-primary}"
  role-level-support:
    backgroundColor: "{colors.role-support-bg}"
    textColor: "{colors.role-support-ink}"
  matrix-mark-lead:
    backgroundColor: "{colors.matrix-lead-bg}"
    textColor: "{colors.matrix-lead-ink}"
    rounded: "{rounded.full}"
  matrix-mark-support:
    backgroundColor: "{colors.matrix-support-bg}"
    textColor: "{colors.matrix-support-ink}"
    rounded: "{rounded.full}"
  modal-dialog:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 20px
```

## Do's and Don'ts

- **Do** reuse the CSS custom properties in `@assets/guide.css` (`--ink`, `--muted`, `--paper`, `--surface`, `--line`, `--accent`, `--accent-dark`, `--navy`, `--radius`, `--space-1`–`7`, `--phase-1`–`5`) instead of introducing new hard-coded hex values.
- **Do** keep typography on the native system sans-serif stack, reserving Georgia serif only for `.brand-mark` and `.phase-number`, and monospace only for prompt/template previews.
- **Do** maintain flat elevation using `1px solid var(--line)` borders and tonal fills; reserve drop shadows for floating overlays (`#modal` and mobile `.role-dock`).
- **Do** preserve keyboard `:focus-visible` outlines (`3px solid` gold/amber, `2px` offset) and `@media (prefers-reduced-motion: reduce)` overrides.
- **Do** use sentence case for headings, labels, navigation, and buttons.
- **Don't** invent a dark theme or add dark-mode overrides unless explicitly approved—the current system is light-mode only with selective `--navy` contrast surfaces.
- **Don't** redefine phase colors inside component stylesheets; change `--phase-1` through `--phase-5` only in `@assets/guide.css`.
- **Don't** add `!important` overrides or re-declare the same selector at different breakpoints unless resolving a confirmed Bootstrap specificity conflict.
- **Don't** use rounded pills for `.doc-status` tags (`Draft`, `New`, `Update`); they intentionally remain sharp (`border-radius: 0`).
- **Don't** add `max-width` character caps (such as `22ch` or `68ch`) to headings, `.lead`, hero sections, or body containers—let text span the full `.container-xl` width to avoid empty right-hand dead space on wide screens.
