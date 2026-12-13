# InternLog adapted Almanac specification

## Current checkpoint status - 2026-12-12

Milestones 1-5 are implemented; Milestone 5.1 accessibility corrections, startup persistence protection and storage resilience hardening are complete. Milestone 6 implementation is complete with recorded automated verification; actual screen-reader speech, Firefox, pixel-diff certification and exhaustive long-content verification remain outstanding. This is a development checkpoint, not full accessibility or product sign-off.

The approved Dashboard activity window is seven local calendar dates: today and the preceding six dates, inclusive. Future, older, missing and invalid date-only values are excluded. Other calendar defaults and displays are not yet consistently local-calendar based.

Next proposed development phase: **Calendar Consistency & Data Integrity**. Proposed scope is consistent local date defaults/display, non-destructive duplicate-ID handling, explicit Profile read-failure/recovery feedback and a user-controlled backup/restore strategy. Restore/merge semantics require a product decision. No implementation of this phase or Milestone 7 is authorized. ATS Resume Analyzer remains a separate proposed future feature; no ATS, AI integration, dependency adoption or Splash redesign is authorized.

This current section supersedes outdated status and next-task statements in the historical records below. Historical sentences and test outcomes are retained as records of their original milestones, not renewed instructions or fresh test results.

## Historical specification and decisions

The original planning text below is retained. Current implementation status and proposal boundaries are stated above; the approved Almanac design and the Milestone 6 calendar definition remain unchanged.

Status: Almanac foundation approved by the user; adapted specification finalized for planning. Shared tokens, typography and Layout implementation are now authorized and complete in milestone 1; Dashboard milestone 2 is also authorized and complete; Internship Tracker (3) and Skill Journal (4) are complete; Profile (5) is complete; Splash and additional libraries remain deferred. Exact values below are the implementation baseline, subject to rendered accessibility validation, not a claim of user approval for every individual token.

## Intent and scope

InternLog is a career management SaaS containing dashboard/analytics, internship tracking, a learning journal, profile/resume management and career recommendations. Preserve all existing content, actions, state, localStorage keys, migration and export behavior. Do not change metrics or claim additional AI capabilities through presentation.

Almanac supplies hierarchy, structured data, disciplined spacing, restrained colors and reduced clutter. Its reference website is not a layout template. No marketing hero, maritime imagery, compulsory square corners, serif form labels or literal printed-book reproduction. This adaptation follows the user's direction over stricter catalog styling rules.

## Typography

- Hanken Grotesk 400/500/600: all UI, navigation, labels, buttons, headings and ordinary reading. Fallback: ui-sans-serif, system-ui, sans-serif.
- Newsreader 400/500: optional extended journal notes and profile narrative only; never inputs, status labels or dense table cells. Fallback: Georgia, serif.
- IBM Plex Mono 400/500: aligned comparative numbers, hours and dates where comparison benefits; never ordinary labels. Fallback: ui-monospace, monospace. Use tabular numerals.
- Page heading: 32px/40px desktop, 28px/36px mobile, weight 600. Section heading: 20px/28px, weight 600. Item title: 16px/24px, weight 600. Body and inputs: 16px/24px. Labels/metadata: 14px/20px. Optional narrative: 17px/28px. Key figures: 32px/40px, reduced to 28px/36px on mobile.
- Sentence case; no tracked capitals or ornamental mono. Cap narrative measure at 65ch. Wrap long company names, roles and links without losing content.
- Milestone 1 uses Google Fonts CSS delivery with display=swap for Hanken Grotesk, Newsreader and IBM Plex Mono and declared local fallbacks. This introduces an external font request, not a package dependency. Self-hosting remains a future portability/privacy option. Hanken 700 is also loaded to preserve existing page bold utility rendering until those pages are redesigned.

## Color and surface baseline

Role tokens (OKLCH) derived from Almanac, with a lighter workspace for sustained application use:

| Token | Value | Purpose |
| --- | --- | --- |
| --color-canvas | oklch(96% 0.008 245) | Main workspace |
| --color-surface | oklch(99% 0.003 245) | Forms and primary data surfaces |
| --color-subtle | oklch(93.5% 0.008 245) | Quiet grouping/hover background |
| --color-ink | oklch(16% 0.020 245) | Headings and primary text |
| --color-text | oklch(24% 0.018 245) | Body text |
| --color-muted | oklch(38% 0.016 245) | Secondary text |
| --color-rule | oklch(80% 0.012 245) | Decorative row separators |
| --color-control-border | oklch(52% 0.016 245) | Input/control boundaries |
| --color-accent | oklch(45% 0.180 350) | Primary action, selected emphasis |
| --color-accent-hover | oklch(37% 0.160 350) | Primary hover |
| --color-on-accent | oklch(99% 0.003 245) | Text on accent |
| --color-focus | oklch(46% 0.190 350) | Keyboard focus |

Magenta is a deep signal, not a large background field. Keep charts mostly neutral with one emphasized series. Status labels retain their meanings and words; supplemental semantic hues may use blue, amber, green and red, distinct from the brand accent. Proposed foreground tokens: info oklch(42% 0.10 250), warning oklch(42% 0.09 75), success oklch(38% 0.09 155), danger oklch(42% 0.15 25), on surface backgrounds. Verify all actual pairs before shipping.

No default glassmorphism, gradients or resting card shadows. Use spacing and rules before adding containers. Radius: 6px controls, 8px grouped surfaces, 12px dialogs; pills only where compact state labels benefit. One containment layer per region. Overlay-only shadow may use 0 12px 32px oklch(16% 0.020 245 / 0.14). Deliberate effects may be explored later; they are not categorically prohibited by this adaptation.

## Spacing, shell and responsive behavior

- Spacing scale: 4, 8, 12, 16, 24, 32, 48px. Row padding 12–16px; section separation 24–32px; page gutters 16px mobile, 24px tablet, 32px desktop.
- Center content within a 1280px maximum width. Preserve four destinations and existing state-based navigation. Selected destination is explicit through text/shape and accessible state, not color alone.
- Desktop: compact shared header, page title and primary action, then task-specific content. Tablet: wrap or stack header actions. Mobile: brand row plus a clearly labeled compact navigation row or accessible disclosure; choose after fit validation, without hiding destinations.
- Below 768px: single-column content and stacked forms/actions as needed. At 768–1023px use two columns only where content remains readable; at 1024px and above give primary data more width than supporting guidance.
- Preserve all record fields when tables reflow into labeled mobile rows. Avoid page-wide horizontal scrolling; provide a labeled local scrolling region only where a true comparison table requires it.

## Component and screen rules

- Buttons: one magenta primary, neutral secondary, clearly labeled destructive action. Target 44px touch height; never less than 24px without adequate spacing. Explicit hover, pressed, focus, disabled and relevant loading states.
- Forms: labels programmatically associated, required/optional status explicit, errors adjacent and announced. Keep existing fields and handlers. Focus is immediate: proposed 2px ring with 3px offset, adjusted after contrast verification.
- Dialogs: accessible name, dialog semantics, focus entry/trap/return, Escape cancellation and background interaction control. Preserve confirmation behavior.
- Navigation: semantic accessible controls matching existing behavior; do not add routing or new destinations as a visual change.
- Dashboard: aligned summary strip, dominant application pipeline, secondary recent-learning and recommendations regions. Avoid equal-weight card grids. Keep all current figures and content.
- Tracker: register-style aligned records with company/role strongest, date/location secondary, status and existing actions consistently placed. Preserve edit/delete/status behavior.
- Journal: dated entries with clear skill titles, notes as reading content, aligned hours/proficiency, existing categories and recommendations retained.
- Profile: professional dossier, clearly grouped editable details, skill summary and resume insights; retain JSON export and all existing copy.
- Recommendations: distinct, calm advisory region; visually separate guidance from measurements. Preserve actual provenance and content. No fabricated confidence, personalization or data-source labels.
- Splash: retain startup functionality in initial scope, simplify visual treatment and respect reduced motion. Removing timing or changing lifecycle requires an explicit behavior decision.
- Analytics: labels, units and textual values accompany visual marks. Do not silently change pipeline scaling, success-rate formulas or goal targets; existing ambiguities remain product decisions in REDESIGN_PROGRESS.md.

## Motion and later library evaluation

Initial policy: CSS state transitions of 120–180ms, short disclosure/overlay transitions up to 220ms. Animate opacity/transform only where useful; name transitioned properties. No default hover lift, rotating icons, pulsing dots, count-up or scroll reveals. Content remains available without entrance animation. Under reduced motion, remove spatial movement and use immediate state feedback. Never delay focus visibility.

A later, separately authorized phase may evaluate selected React UI libraries, Motion for React, Lenis and custom CSS effects. These are candidates, not selected dependencies or a permission to install.

- React UI libraries: evaluate accessible primitives, styling control, React/TypeScript compatibility, keyboard behavior, maintenance, license and bundle impact. Avoid overlapping component systems or imported preset dashboard aesthetics.
- Motion for React: consider targeted layout continuity and transitions that explain state changes; compare against simpler CSS. Validate reduced motion, interruption and rendering performance.
- Lenis: evaluate only for a demonstrated scrolling benefit. Native scrolling is the baseline for this data-oriented app. Retain keyboard, touch, anchor, focus and nested-scroll behavior; exclude dialogs and disable smoothing for reduced motion. Reject if the benefit does not justify complexity.
- Custom CSS effects: prototype a small number that clarify hierarchy or feedback; no decoration that obscures text/data or slows interaction.
- Before adoption: check current official documentation, package versions, compatibility and licensing; prototype within authorized scope; measure bundle/runtime cost; test accessibility and mobile performance; record accepted/rejected options and rationale here and in HANDOFF.md.

## Validation and portability

This is a specification, not a rendered or accessibility-tested implementation. Future checks: 320, 375, 768, 1280, 1440 and 1920px; keyboard-only navigation; dialogs/forms; empty/long-content states; 200% zoom; reduced motion. Aim for WCAG AA text contrast (4.5:1 normal, 3:1 large) and 3:1 meaningful control/focus boundaries. Check actual rendered combinations, including status and hover states.

Keep AGENTS.md, this file, REDESIGN_PROGRESS.md and HANDOFF.md in the repository. No agent-specific tool is required to interpret the specification. The installed Hallmark reference remains optional background; these decisions are authoritative for the adaptation. Update progress and handoff at each meaningful milestone and before stopping.

## Decision history

- All 50 Hallmark catalog descriptions were reviewed; Almanac, Ink and Console specs/images were shortlisted.
- User approved Almanac as a foundation, explicitly allowing departures from its literal website and later library/effect exploration.
- This milestone finalizes the adapted specification and documentation only. No component changes, library installation or redesign implementation authorized or performed.

## Milestone 1 decisions

- Mobile navigation uses four visible labeled buttons in a separate row, preserving state-based view switching. Desktop navigation shares the brand row.
- Base Hanken typography is applied globally; optional Newsreader narrative and IBM Plex numeric utilities are available but not applied to deferred page components.
- Tokens live in src/index.css; Layout uses semantic CSS classes. Existing page typography sizes and surfaces remain until their own milestones.


## Milestone 2 Dashboard decisions

- Editorial metric strip, primary pipeline table, secondary recent-skills list and separate static-guidance section. No added interactive controls or services.
- User explicitly authorized corrected pipeline scaling. Status counts stay unchanged; visual width is count / total applications * 100, not the old capped count * 20. Rejected is included to account for every typed status. Empty totals show N/A shares; numeric percentages round, bar lengths do not.
- Existing skill total, rolling seven-day filter, interview count and last-five-added ordering preserved. Label recent activity precisely; do not invent an application history or reorder by date.
- Original recommendations remain, explicitly labeled static guidance; skills-logged fact moved beside actual recent-skill data. No AI/integration claim.

## Milestone 4 decisions

Journal uses existing Almanac button/form/dialog primitives, ruled dated entries, text category filters with aria-pressed, and proficiency/time values. Existing filter counts, descending date order, callback payloads and recommendation conditions preserved. Guidance is static copy selected by fixed rules, not AI. ATS Resume Analyzer is only a proposed future feature, unimplemented and unapproved for development.


## Milestone 5 decisions — 2026-12-11

Approved draft-based Profile editing replaces keystroke persistence. All ten fields, including education, are editable; Save validates and writes the complete profile to internlog-profile, Cancel discards the draft. Only full name is required; optional email and social URLs are validated when supplied. Scheme-less social URLs remain supported. Existing valid strings/defaults/calculations/export contract are preserved. Malformed field values fall back in memory; no storage rewrite occurs merely from viewing. Storage failure keeps the draft and reports an accessible error.

Profile uses an editorial identity/contact dossier, ruled education and skill registers, aligned career statistics and explicitly labeled JSON export. No new design system or dependencies. ATS Analyzer remains proposed only.


## Milestone 6 approved stabilization — 2026-12-11

Approved “This week” definition: seven local calendar dates, today and the preceding six dates inclusive. Future dates, dates older than that window, missing values and invalid date-only strings are excluded. Interpret YYYY-MM-DD as a calendar date, never through UTC string parsing; calculate the lower bound by calendar arithmetic, not milliseconds. This supersedes the earlier preserved weekly-filter limitation. No other analytics definition changes.

Dashboard, Tracker and Journal each use one page h1; sections use h2 and record/recommendation headings use h3. Journal's learning register has a visually hidden h2. Existing typography sizes and layout remain unchanged through scoped selectors; Profile and Layout heading structures remain unchanged. Tracker's native delete dialog explicitly contains Tab navigation among currently visible enabled controls. No new design direction, dependency or feature is approved.
