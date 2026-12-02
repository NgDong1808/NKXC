---
name: "NKXC"
description: "Trạm điều phối công việc theo khung giờ, đồng hồ tập trung thực tế và sổ kỷ luật cá nhân chuẩn bảng giờ tàu Shinkansen"
colors:
  forest-deep: "#0F3D3E"
  forest-mid: "#175254"
  forest-soft: "#DCE8E8"
  forest-muted-on-dark: "#CFE4E5"
  signal-orange: "#C2410C"
  signal-orange-bright: "#C2410C"
  signal-orange-tint: "#FDE9E1"
  signal-orange-ink: "#8E2C07"
  amber-tint: "#FDF2DC"
  amber-ink: "#7A4800"
  low-tint: "#E2ECEC"
  low-ink: "#1C4345"
  success-tint: "#DCF0E4"
  success-ink: "#114C2F"
  danger-tint: "#FEE4E2"
  danger-ink: "#A61B11"
  bg-ivory: "#F4F3EE"
  bg-ivory-subtle: "#E8E6DD"
  surface-paper: "#FFFFFF"
  surface-tinted: "#EDEBE2"
  ink-primary: "#152124"
  ink-secondary: "#35474B"
  ink-muted: "#4B5F63"
  border-rule: "#D2CFC3"
  border-strong: "#B3B0A1"
typography:
  display:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "clamp(3.5rem, 14vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Be Vietnam Pro, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Be Vietnam Pro, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1.03125rem"
    fontWeight: 700
    lineHeight: 1.35
  body:
    fontFamily: "Be Vietnam Pro, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.8125rem"
    fontWeight: 700
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "10px"
  md: "14px"
  lg: "20px"
  xl: "24px"
components:
  button-signal:
    backgroundColor: "{colors.signal-orange-bright}"
    textColor: "{colors.surface-paper}"
    rounded: "{rounded.sm}"
    padding: "8px 13px"
    height: "40px"
  button-forest:
    backgroundColor: "{colors.forest-deep}"
    textColor: "{colors.surface-paper}"
    rounded: "{rounded.sm}"
    padding: "8px 13px"
    height: "40px"
  button-outline:
    backgroundColor: "{colors.surface-paper}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "9px 14px"
    height: "44px"
  habit-chip:
    backgroundColor: "{colors.surface-paper}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
    height: "42px"
  habit-chip-completed:
    backgroundColor: "{colors.forest-deep}"
    textColor: "{colors.surface-paper}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
    height: "42px"
  task-sheet:
    backgroundColor: "{colors.surface-paper}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "14px 16px"
  panel-box:
    backgroundColor: "{colors.surface-paper}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: "20px"
  form-input:
    backgroundColor: "{colors.bg-ivory}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "11px 13px"
    height: "44px"
---

# Design System: NKXC

## Overview

**Creative North Star: "Sổ Lịch Tàu Shinkansen (The JR Dispatch Timetable)"**

NKXC approaches personal work and discipline with the calm, mechanical clarity of a Japanese high-speed rail timetable and station canopy. Instead of floating disconnected to-do cards on an indeterminate canvas, every commitment is anchored to a continuous vertical chrono-rail with explicit departure times, planned versus actual focus minutes, and stamped outcome records. High-density utility meets tactile paper-and-ink legibility, built specifically for effortless one-handed thumb operation as a standalone iPhone PWA as well as two-column desktop dispatch.

The visual world balances deep station-signage forest teal (`--forest-deep`) with warm mist-ivory ledger paper (`--bg-ivory`) and high-contrast burnt signal orange (`--signal-orange` / `--signal-orange-bright`) reserved strictly for live ignition states, urgent priority markers, and active streak momentum—calibrated for crisp WCAG AA contrast with white labels and sunlit mobile legibility. The system rejects decorative gradients, glassmorphism blur, hero marketing banners, and ornamental eyebrows above section headings.

**Key Characteristics:**
- **Chrono-Rail Spine:** Tasks lock onto a continuous 2px vertical track with circular station nodes (`14px`) and right-aligned tabular timestamps.
- **Station Canopy Authority:** A solid deep-teal header (`--forest-deep`) houses brand identity, live Streak/Freeze pills, and an always-ready Focus Dock in the first viewport.
- **Outcome Stamp Discipline:** Completed work displays a structured ticket-stub outcome stamp pairing a monospace badge with concrete results rather than a bare checkmark.
- **Dual-Voice Vietnamese & Tabular Type:** Crisp Vietnamese geometric sans-serif (`Be Vietnam Pro`) handles UI prose while `JetBrains Mono` (`tabular-nums`) governs every clock, duration, date, and metric.
- **Context-Aware iOS & Web Navigation:** Flex-ordered top navigation strip directly below the canopy in standard mobile/desktop browsers (`order: -1`) that automatically locks into a `100dvh` app-shell bottom thumb-bar (`order: 2` with `env(safe-area-inset-bottom)`) when installed as a standalone iPhone Home Screen PWA.

## Colors

The palette pairs architectural railway-signage teal and warm ivory ledger neutrals with high-visibility signal orange and semantic ticket-stamp tints.

### Primary
- **Station Forest Deep** (`--forest-deep`): Anchors the top station canopy, full-commitment Focus chamber, active calendar selection, completed habit chips, unlocked streak milestones, and the 2px vertical timetable spine.
- **Station Forest Mid** (`--forest-mid`): Provides interactive hover feedback on forest buttons, scrollbar thumbs, task sheet hover borders, and scheduled calendar dots.
- **Station Forest Soft** (`--forest-soft`): Tints active navigation tab pills and task action hover states without overwhelming primary content.
- **Canopy Mist On Dark** (`--forest-muted-on-dark`): Renders secondary dates, timer status captions, and field labels legibly over deep forest surfaces.

### Secondary
- **Signal Orange & Bright** (`--signal-orange`, `--signal-orange-bright`): Unified burnt signal orange driving primary ignition buttons ("Bắt đầu", "Lưu vào lộ trình"), keyboard focus rings (`2.5px` outline), text carets, header Streak pills, active Pomodoro mode pills, progress bars, high-priority station nodes, focused task borders (`2px`), today's calendar cell border, and peak Level-4 heatmap cells.
- **Signal Orange Tint & Ink** (`--signal-orange-tint`, `--signal-orange-ink`): Pairs soft warm tint backgrounds with dark burnt-orange text for high-priority capsules and inline "Bấm giờ làm" triggers.

### Tertiary
- **Amber Dispatch Tint & Ink** (`--amber-tint`, `--amber-ink`): Marks medium-priority capsules, active daily review stars (paired with `#D99B26` border), and synthetic sample-data indicators (`.demo-top-pill` and `.sample-banner`).
- **Outcome Emerald Tint & Ink** (`--success-tint`, `--success-ink`): Reserved exclusively for the `.outcome-stamp` ticket block and its solid monospace confirmation badge when recording task deliverables.
- **Low-Priority Slate Tint & Ink** (`--low-tint`, `--low-ink`): Quietly labels low-priority capsules without competing against urgent items.
- **Danger Coral Tint & Ink** (`--danger-tint`, `--danger-ink`): Surfaces only on destructive hover states ("Xóa") to prevent accidental deletion.

### Neutral
- **Warm Ivory Canvas** (`--bg-ivory`): Primary app background, recessed form inputs, unselected calendar cells, inline task action buttons, and Level-0 heatmap cells—reducing glare compared to pure white.
- **Subtle Recessed Ivory** (`--bg-ivory-subtle`): Segmented control tracks, duration badge backgrounds, priority bar tracks, custom scrollbar tracks, and internal action dividers.
- **Crisp Ledger Paper** (`--surface-paper`): Elevated foreground surface for task sheets, review/analytics panels, habit chips, bottom sheets, and navigation bars.
- **Tinted Hover Paper** (`--surface-tinted`): Warm paper hover fill for outlined secondary buttons.
- **Charcoal Timetable Ink** (`--ink-primary`): Primary reading ink for task titles, form values, and toast notifications.
- **Slate Secondary Ink** (`--ink-secondary`): Supporting descriptions, subtask labels, segmented button text, and completed strikethrough titles.
- **Muted Track Ink** (`--ink-muted`): Estimated durations, inactive tab icons, and muted subtask strikethroughs.
- **Warm Rule & Strong Borders** (`--border-rule`, `--border-strong`): Warm stone `1px–1.5px` hairlines separating paper cards, form inputs, dashed subtask dividers, and empty states.

### Named Rules
**The Signal Scarcity Rule.** Signal orange (`--signal-orange` and `--signal-orange-bright`) is strictly reserved for active timer ignition, Streak momentum, high-priority alerts, and focus indicators—never for passive containers or decorative backgrounds.

**The Canopy Contrast Rule.** Dark surfaces (`--forest-deep` and `#14494B`) appear only in the top Station Canopy, the dedicated Focus Chamber, and completed/selected badges; main workspaces always rest on warm ivory (`--bg-ivory`) with crisp white paper sheets (`--surface-paper`).

**The Tint-and-Ink Pairing Rule.** Semantic status capsules and stamps never put saturated raw hues behind dark text; always pair a high-lightness tint (`--signal-orange-tint`, `--amber-tint`, `--success-tint`) with its dedicated deep ink (`--signal-orange-ink`, `--amber-ink`, `--success-ink`).

## Typography

**Display & Numeric Font:** `JetBrains Mono` (self-hosted Woff2 variable weight `400–800`, fallback `ui-monospace, SFMono-Regular, monospace`)
**Body & Interface Font:** `Be Vietnam Pro` (self-hosted Woff2 weights `400, 500, 600, 700, 800`, fallback `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`)

**Character:** `Be Vietnam Pro` delivers open counters and unmistakable Vietnamese diacritic clarity at compact mobile sizes, while `JetBrains Mono` brings mechanical railway-clock precision to every number, timestamp, and statistical readout.

### Hierarchy
- **Display Clock** (`800` weight, `clamp(3.5rem, 14vw, 5.5rem)`, line-height `1.05`, letter-spacing `-0.04em` in `JetBrains Mono`): Anchors the full-commitment Focus chamber countdown.
- **Stat Datum & Dock Readout** (`700–800` weight, `1.375rem–1.875rem` / `22px–30px`, line-height `1.15` in `JetBrains Mono`): Renders monthly summary KPIs (`1.875rem`), milestone day counts (`1.375rem`), and the header Focus Dock timer (`1.375rem`).
- **Headline / Section Title** (`800` weight, `1.1875rem–1.25rem` / `19px–20px`, line-height `1.15–1.2`, letter-spacing `-0.02em` to `-0.025em`): Titles major workspace sections, calendar month headers, bottom sheets, and the `NKXC Lộ Trình` brand lockup. Uses `text-wrap: balance`.
- **Task Title** (`700` weight, `1.03125rem` / `16.5px`, line-height `1.35`): Primary scannable commitment line inside each `.task-sheet`.
- **Body & Form Input** (`400–600` weight, `0.9375rem–1rem` / `15px–16px`, line-height `1.5`): Default reading copy, instructions, and form controls (base `1rem` on `button, input, select, textarea` with `0.9375rem` styled inputs).
- **Compact UI & Capsule Label** (`600–700` weight, `0.75rem–0.875rem` / `12px–14px`): Habit chips (`0.875rem`), buttons (`0.8125rem–0.875rem`), priority capsules (`0.75rem`), `.demo-top-pill` (`0.75rem`), calendar weekdays (`0.8125rem`), and mobile tab labels (`0.75rem`).

### Named Rules
**The Tabular Time Rule.** Every clock readout, schedule timestamp (`09:30`), duration estimate (`45p`), calendar day number, heatmap cell, and completion fraction (`8/10`) must use `JetBrains Mono` with `font-variant-numeric: tabular-nums` so digits never jitter during countdowns or vertical scans.

**The No-Kicker Rule.** Section headings stand on their own weight (`1.25rem`, `800`, `--forest-deep`) with asymmetrical vertical rhythm (`22px` top margin, `10px` bottom margin); never place uppercase eyebrow labels or decorative kickers above a heading.

## Layout

NKXC uses a flex-column document shell (`body { display: flex; flex-direction: column; min-height: 100dvh; }`) with a `1120px` max-width content container (`.station-inner` and `.app-shell`, `padding: 14px 16px 28px`).

- **Chrono-Timetable Grid:** Each `.timetable-row` uses a strict 3-column CSS Grid (`58px 28px 1fr`, `4px` column gap, `14px` row gap). Column 1 right-aligns the start time and estimated duration; Column 2 centers the `14px` station node directly over the `2px` absolute vertical rail positioned at `left: 72px`; Column 3 houses the expandable `.task-sheet`.
- **Adaptive Flex-Order Navigation & Standalone iOS App Shell:**
  - **Mobile Browser (`max-width: 919px`):** `.station-header` takes `order: -2` and `.bottom-tabbar` takes `order: -1` (`padding: 4px 8px`, `border-bottom: 1.5px solid var(--border-rule)`), keeping all 5 destinations immediately visible in the first viewport without colliding with Safari's bottom browser toolbar.
  - **Standalone iPhone Home Screen PWA (`(display-mode: standalone) and (max-width: 919px)`):** `html, body` lock to `height: 100dvh; overflow: hidden;`, `.app-shell` becomes an independent touch-scrolling pane (`overflow-y: auto`), and `.bottom-tabbar` moves to the bottom (`order: 2`) with `calc(8px + env(safe-area-inset-bottom))` clearance for one-handed thumb reach.
  - **Desktop (`min-width: 920px`):** `.bottom-tabbar` remains `order: -1` directly under `.station-header` (`order: -2`) as a `position: sticky; top: 0` horizontal bar (`max-width: 1120px` inner flex row).
- **Responsive Breakpoints:**
  - `600px`: Streak milestones expand from a 2-column grid to 4 columns.
  - `700px`: Task/Habit/Outcome drawers transition from bottom-anchored sheets (`border-radius: 20px 20px 0 0`) to centered modal dialogs (`border-radius: 18px`, `20px` outer padding).
  - `720px`: Monthly KPI summary strip expands from `2×2` to `4×1` equal columns.
  - `860px`: Monthly analytics splits into an asymmetric two-column grid (`1.3fr 1fr`, `20px` gap) pairing the 7-column heatmap with priority bars.
  - `920px`: Today view splits into `1.55fr 1fr` (`24px` gap, timetable left + daily review right); Calendar view splits into `1.2fr 1fr` (month grid left + selected day timetable right).

## Elevation & Depth

NKXC is **structural and border-led by default**, relying on crisp `1px–1.5px` warm stone rules (`--border-rule` and `--border-strong`) and surface contrast (`#FFFFFF` paper over `#F4F3EE` warm ivory) rather than resting drop shadows. Shadows appear only to signal active hover lift, floating notifications, standalone bottom-bar separation, or modal sheets.

### Shadow Vocabulary
- **Elevated Hover & Floating Surface** (`box-shadow: 0 6px 20px rgba(0, 0, 0, 0.06)` via `--shadow-elevated`): Applied when hovering `.task-sheet`, on the standalone `.focus-station` chamber, and on floating `.toast-msg` pills.
- **Segmented Active Lift** (`box-shadow: 0 2px 5px rgba(0, 0, 0, 0.06)`): Gives the active `.seg-btn` filter tab tactile separation inside its recessed track.
- **Standalone Bottom-Bar Anchor** (`box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.05)`): Separates the bottom-docked navigation bar from scrolling content in standalone iOS PWA mode; suppressed (`box-shadow: none`) when top-docked in browser mobile and desktop modes.
- **Bottom Sheet Overlay** (`box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.12)` via `--shadow-sheet`): Grounds slide-up drawers over the dimmed `rgba(15, 34, 36, 0.52)` backdrop without any `backdrop-filter` blur.

### Named Rules
**The Crisp-Border-First Rule.** Cards, panels, habit chips, and KPI blocks sit flat at rest with `1.5px solid var(--border-rule)` borders; never apply resting drop shadows to list items or grid cells, and never use `backdrop-filter` glass blur.

## Shapes

Geometry follows a disciplined mechanical ticket-and-signage progression: compact `8px` (`--radius-sm`) corners for interactive buttons, form inputs, segmented controls, and outcome stamps; `12px` (`--radius-md`) for task sheets, habit chips, Focus Dock, and KPI cards; `16px` (`--radius-lg`) for major multi-element containers (`.panel-box`, `.focus-station`); `18px–20px` for modal/bottom-sheet shells; and full `999px` (`--radius-pill`) capsules exclusively for status badges, `.demo-top-pill`, Streak/Freeze counters, progress tracks, and toast notifications.

Borders do semantic work: `1.5px solid` defines standard paper edges, `2px solid` frames interactive checkboxes, focused task sheets (`.is-focused`), and today's calendar cell, `3px solid` rings circular timetable station nodes (`14px` diameter), and `1px dashed` separates subtasks inside a task sheet or marks empty timetable states. Motion uses `--ease-out-expo` (`cubic-bezier(0.16, 1, 0.3, 1)`) for crisp `0.15s–0.26s` panel settles and `scale(0.98)` active button presses, collapsing to `0.01ms` under `prefers-reduced-motion: reduce`.

## Components

### Buttons
Tactile, compact dispatch controls engineered for single-thumb certainty with `40px–44px` minimum heights.
- **Shape:** `8px` radius (`--radius-sm`) across all rectangular action buttons; `6px` on compact inline task actions (`.btn-task-act`, `36px` min-height).
- **Signal Primary (`.btn-signal`):** Signal Orange Bright (`--signal-orange-bright`) fill with white `700`-weight text (`0.84375rem`, `8px 13px` padding, `40px` min-height). Darkens to `#9E3409` on hover and scales to `0.98` on press.
- **Forest Primary (`.btn-forest`):** Station Forest Deep (`--forest-deep`) fill with white `700`-weight text and subtle `1px solid rgba(255, 255, 255, 0.24)` inner-contrast border; shifts to `--forest-mid` on hover.
- **Outlined Secondary (`.btn-outline`):** Crisp white paper fill, `1.5px solid var(--border-strong)`, `600`-weight charcoal ink (`0.875rem`, `9px 14px` padding, `44px` min-height). Hover shifts border to `--forest-deep` and background to `--surface-tinted`.
- **Dark Canopy Ghost (`.btn-ghost-dark`):** Translucent ivory fill (`rgba(244, 243, 238, 0.12)`) and `1px solid rgba(244, 243, 238, 0.28)` border for secondary timer actions ("Lưu số phút đã chạy", "Đặt lại") inside `--forest-deep` chambers.
- **Keyboard Focus:** Universal `:focus-visible` ring of `2.5px solid var(--signal-orange)` with `2px` offset.

### Chips & Pills
- **Daily Habit Chip (`.habit-chip`):** Horizontal scrollable pill-card (`12px` radius, `1.5px solid var(--border-rule)`, `8px 12px` padding, `42px` min-height) containing a `20px` rounded-square checkbox (`6px` radius). When `.completed`, the chip fills solid `--forest-deep` with white text while its inner check badge ignites in `--signal-orange-bright`.
- **Priority & Time Capsules (`.badge-capsule`):** Full pill (`999px`), `3px 10px` padding, `0.75rem` bold text using semantic tint-and-ink pairs (`.badge-high`, `.badge-medium`, `.badge-low`) or monospace subtle ivory (`.badge-time`).
- **Demo Status Top Pill (`.demo-top-pill`):** Compact one-tap clear pill (`999px` radius, `4px 10px` padding, `0.75rem` `700` weight, `--amber-tint` fill, `--amber-ink` text, `1px solid #D9B878`, hover `#FCE8BE`) surfaced inline next to the first section title whenever synthetic sample data is active.
- **Header Streak & Freeze Pills (`.streak-pill`, `.freeze-pill`):** Full-pill monospace counters in the canopy—solid `--signal-orange-bright` for active streak days and translucent bordered white for Streak Freeze tokens.

### Cards / Containers
- **Task Sheet (`.task-sheet`):** `12px` radius (`--radius-md`), `--surface-paper` background, `1.5px solid var(--border-rule)`, `14px 16px` padding. Hovering shifts border to `--forest-mid` and adds `--shadow-elevated`. Active timer attachment (`.is-focused`) upgrades border to `2px solid var(--signal-orange)` on `#FFFFFF`; completed state (`.is-done`) mutes surface to `#F8F8F4` with strikethrough title.
- **Workspace Panel (`.panel-box`):** `16px` radius (`--radius-lg`), `--surface-paper` background, `1.5px solid var(--border-rule)`, `20px` internal padding. Houses Daily Review, Calendar Month Grid, Heatmap, Priority Bars, and Backup panels.
- **Outcome Stamp (`.outcome-stamp`):** Embedded `8px`-radius emerald ticket block (`--success-tint` background, `1px solid #B3DEC4`, `8px 12px` padding) pairing a dark `--success-ink` monospace tag (`ĐẠT KẾT QUẢ` / `KỲ VỌNG`) with outcome prose.

### Inputs / Fields
- **Style (`.form-input`, `.form-select`, `.form-textarea`):** Full-width, `8px` radius (`--radius-sm`), recessed `--bg-ivory` fill with `1.5px solid var(--border-strong)`, `11px 13px` padding, `44px` min-height (`92px` for textareas), `0.9375rem` text. Date, time, and duration fields add `.mono-num` for tabular alignment.
- **Focus:** Background brightens to `#FFFFFF`, border shifts to `--forest-deep`, paired with the global `2.5px` `--signal-orange` `:focus-visible` outline and `--signal-orange` text caret.

### Navigation
- **Adaptive 5-Tab Bar (`.bottom-tabbar`):** Houses 5 `.tab-item` destinations (`22px` stroke SVG icon + `0.75rem` `700`-weight label in `--ink-muted`; `.active` switches to `--forest-deep` text on `--forest-soft` fill). Docks below the canopy (`order: -1`, `44px` min-height) in mobile browsers, pins as a bottom app-frame thumb bar (`order: 2`, `52px` min-height, safe-area inset) in standalone iPhone PWA mode, and stretches into a sticky horizontal row (`42px` min-height, `0.875rem` text) at `≥920px`.
- **Segmented Filter (`.segmented`):** Recessed `--bg-ivory-subtle` container (`8px` radius, `4px` padding) holding `6px`-radius `.seg-btn` options; active state lifts onto `--surface-paper` with `--forest-deep` text.

### Signature Components
- **Shinkansen Chrono-Timetable Rail (`.timetable-rail`):** Vertically connects every scheduled task along a `2px` `--forest-deep` track (`left: 72px`) with `14px` `.station-node` circles that reflect priority and completion (`--surface-paper` hollow ring for pending, `--signal-orange-bright` filled for high priority, solid `--forest-deep` for completed).
- **Canopy Focus Dock (`.focus-dock`):** Always-accessible live timer bar embedded inside the top header (`#14494B` fill, `12px` radius, `1px solid rgba(255, 255, 255, 0.22)`), displaying a `#FF7A45` `.live-dot`, bound task title, tabular countdown (`1.375rem`), and instant start/add buttons.
- **Monthly Productivity Heatmap (`.heatmap-wrap`):** 7-column square cell matrix (`.heat-cell`, `6px` radius, monospace day numbers) stepping across five calibrated intensity levels from warm ivory (`.heat-0`), soft teal (`.heat-1: #CBE2E0`, `.heat-2: #7BB5B3`), deep forest (`.heat-3`), to peak signal orange (`.heat-4`).
- **Optional Cultivation Realm Layer (`.cultivation-banner`, `.realm-ladder`, `.pavilion-grid`):** Toggleable via `.cultivation-toggle-pill` in the station canopy without altering the core JR Timetablepalette or tokens—using `--forest-mid` canopy drawers, `--amber-tint` / `--amber-ink` `.realm-seal` pills, tabular `.qi-track` progress bars, 9-step `.realm-step` progression cells, and `.pavilion-item` exchange cards on `--bg-ivory`.

## Do's and Don'ts

### Do:
- **Do** anchor scheduled daily tasks onto the 3-column `.timetable-rail` (`58px 28px 1fr`) with right-aligned `JetBrains Mono` timestamps and explicit estimated vs. actual minutes.
- **Do** apply `font-variant-numeric: tabular-nums` (`.mono-num`) on every timer, clock, date, fraction, percentage, and calendar/heatmap cell.
- **Do** preserve `40px–44px` minimum touch heights on interactive controls and honor `env(safe-area-inset-top)` and `env(safe-area-inset-bottom)` alongside the standalone `100dvh` app-shell navigation rule.
- **Do** pair completed tasks with the `.outcome-stamp` block so outcomes and actual focus minutes remain visibly first-class alongside completion status.
- **Do** keep section headers clean with asymmetrical spacing (`22px` above, `10px` below) and `800`-weight `--forest-deep` titles.

### Don't:
- **Don't** place uppercase kickers, eyebrows, or micro-badges above `.section-title` headings.
- **Don't** flood workspaces or passive cards with `--signal-orange-bright`; reserve signal orange strictly for primary timer/save actions, high-priority indicators, active streaks, peak heatmap cells, and focus rings.
- **Don't** introduce `backdrop-filter` blur, frosted glass modals, decorative background gradients, or resting drop shadows on default cards and list items.
- **Don't** use external icon fonts or emoji glyphs for UI chrome; use crisp `2px–2.5px` stroke inline SVGs matching the station-signage line weight.
- **Don't** allow synthetic demo data to masquerade as user history—always surface `.demo-top-pill` and `.sample-banner` with one-tap clear actions whenever sample state is active.
