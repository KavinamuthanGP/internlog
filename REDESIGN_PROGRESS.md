# Redesign progress

## Final Splash treatment (2026-12-13)

The original Almanac visual implementation is complete. The Splash now uses the shell chart mark, a ruled pale sheet, slate canvas and magenta progress line. Only SplashScreen.tsx and scoped startup rules in src/index.css changed in application source. App still owns startup and navigation. The existing 200/800/1000 ms presentation cues, 4000 ms fade trigger and 500 ms dismissal delay remain. Reduced motion shows the mark and title immediately.

Production Chrome verified startup and dismissal at 375 x 812 with reduced motion and 1440 x 900 with standard motion. Dashboard appeared at 4.53 s and 4.51 s respectively. All four sample-data views matched pre-change screenshots pixel for pixel at both widths. The final comparison served the project manifest and used fallback fonts; zero console or page errors. Both TypeScript projects, ESLint and production build passed. Existing Browserslist warning persists. Firefox, Edge and screen-reader speech were not tested in this task. Earlier pending Splash statements are historical. Next task: review the uncommitted visual diff alongside existing reliability work.


## Final reliability corrections (2026-12-13)

Invalid date-only values now display as Invalid Date, sort after dated Journal entries and are excluded from weekly counts. Opening an untouched Journal form refreshes its local date. Reopening an edited draft preserves its fields. Tests passed for leap dates, impossible dates, offset timestamps, both offset zones, the 192 weekly assertions, and production Chrome Journal add/delete with a simulated year rollover and draft reopen. Existing reliability regressions, TypeScript, ESLint and production build passed (existing Browserslist warning).

Supersedes the calendar-display, date-default, duplicate-ID and Profile hydration findings recorded below. Dashboard, Tracker and Journal format stored calendar dates consistently across timezones. Tracker and Journal use local dates for defaults. The seven-date metric and export timestamp contract are preserved.

Collections exclude otherwise-valid records sharing an ambiguous ID from live state and export, retain unambiguous records, and pause persistence and migration for the affected collection. Original raw data remains available for manual recovery. New records choose an unused ID within the current collection. Profile distinguishes an absent key from unreadable or damaged data, retains recoverable fields and blocks Save in recovery mode. Failed or conflicting saves retain the open draft. Copy draft text before navigating away or reloading.

Validation passed: tests/reliability.cjs (calendar boundaries in two offset zones, current and legacy duplicate protection for both collections), 192 existing Dashboard date assertions, both TypeScript configurations, ESLint and production build. tests/reliability-browser.cjs passed against production assets in isolated Chrome using optional global Puppeteer Core and CHROME_PATH: Tracker CRUD, Journal add/delete, Profile Save/Cancel, malformed/partial/denied reads and draft protection. External font requests were blocked. Existing Browserslist warning persists. Firefox, Edge and screen-reader speech were not retested. Import/restore, cross-tab synchronization and midnight refresh remain outside this correction. Checkpoint 49a99d1 exists; older checkpoint preparation instructions below are historical. Next task: review this uncommitted reliability diff.


## Current checkpoint status - 2026-12-12

Milestones 1-5 are implemented; Milestone 5.1 accessibility corrections, startup persistence protection and storage resilience hardening are complete. Milestone 6 implementation is complete with recorded automated verification; actual screen-reader speech, Firefox, pixel-diff certification and exhaustive long-content verification remain outstanding. This is a development checkpoint, not full accessibility or product sign-off.

The approved Dashboard activity window is seven local calendar dates: today and the preceding six dates, inclusive. Future, older, missing and invalid date-only values are excluded. Other calendar defaults and displays are not yet consistently local-calendar based.

Next proposed development phase: **Calendar Consistency & Data Integrity**. Proposed scope is consistent local date defaults/display, non-destructive duplicate-ID handling, explicit Profile read-failure/recovery feedback and a user-controlled backup/restore strategy. Restore/merge semantics require a product decision. No implementation of this phase or Milestone 7 is authorized. ATS Resume Analyzer remains a separate proposed future feature; no ATS, AI integration, dependency adoption or Splash redesign is authorized.

This current section supersedes outdated status and next-task statements in the historical records below. Historical sentences and test outcomes are retained as records of their original milestones, not renewed instructions or fresh test results.

### Outstanding findings and evidence limits

- Tracker and Journal form defaults still derive dates using UTC ISO conversion. Tracker, Journal and Dashboard recent-entry displays still parse date-only strings as timestamps; these can show a different local day. The Milestone 6 weekly utility itself is already corrected.
- Collection validation accepts duplicate IDs; update/delete handlers match all records sharing an ID. Recovery must protect originals rather than silently discard duplicates.
- Profile loading falls back to demonstration defaults on read/parse failure without a recovery warning; later Save may replace the original profile. Collection storage protection does not provide an equivalent Profile recovery workflow.
- JSON export exists; restore/import, automatic repair and full cross-tab synchronization do not. Previously lost records cannot be reconstructed without backups. The weekly count also refreshes on render rather than automatically at midnight.
- Existing Chrome/Edge reports support prior browser checks; no browser or screen-reader tests were rerun for checkpoint preparation. The Chrome production download directories under .hallmark/milestone6/chrome-5178-downloads/ and .hallmark/storage-resilience/regression-chrome-5178-downloads/ are empty despite corresponding report claims. Treat those downloads as previously reported, not currently inspectable retained evidence.

### Checkpoint preparation performed - 2026-12-12

Only DESIGN_PLAN.md, REDESIGN_PROGRESS.md, HANDOFF.md and the root .gitignore are changed in this preparation. Six mixed-encoding lines were decoded as Windows-1252; existing valid UTF-8 text was preserved. The documents are written as UTF-8 with their existing CRLF line endings. AGENTS.md already decodes as UTF-8 and is unchanged. Historical text is retained under explicitly historical headings.

The root .gitignore adds only /tsconfig.app.tsbuildinfo and /tsconfig.node.tsbuildinfo. Both generated compiler metadata files remain physically present. Application source, storage logic, schemas, tests, dependencies and existing evidence are unchanged. No staging, commit, cleanup or next milestone is performed.

Verification for this preparation: strict UTF-8 decoding and complete before/after document comparison, historical-line preservation, existing ignore-rule preservation, build-info presence, source/evidence content hashes, git diff --check and final Git status. No build or artifact-writing browser harness is run. Prior build/lint/browser results below remain historical.

## Historical stage summary and milestone records

The original last-updated line and component table below describe their historical scope. Use the current checkpoint status above for Milestones 5.1 and 6 and storage hardening. Hallmark classification is recorded in HANDOFF.md.

Last updated: 2026-12-11. Stage: milestones 1–5 complete; Splash pending.

## Historical milestone log

1. Located and read Hallmark v2.0.0; reviewed audit guidance and source components.
2. Ran Hallmark static audit in app scope with modern-minimal genre: 27 FAIL, 3 REFLEX, 19 WARN across nine files. These are tool classifications, not severity counts or browser results.
3. Created AGENTS.md, DESIGN_PLAN.md, REDESIGN_PROGRESS.md and HANDOFF.md for agent continuity.
4. Evaluated 50 Hallmark catalog descriptions and inspected Almanac, Ink and Console specifications/reference images. Recommended Almanac; approval was pending at that milestone. Updated design plan and handoff; no application files changed.

## Component status

| Component | Audit | Implementation |
| --- | --- | --- |
| Layout/navigation | Browser validated | Milestone 1 complete |
| Dashboard | Empty/populated browser fixtures validated | Milestone 2 complete |
| InternshipTracker | Browser validated | Milestone 3 complete |
| SkillJournal | Empty/populated/filter/CRUD/dialog validation passed | Milestone 4 complete |
| Profile/resume | Browser fixture validated | Milestone 5 complete |
| SplashScreen | Source inspected | Pending |
| index.css / shared theme | Build and browser validated | Tokens/base typography/focus/reduced motion complete |

## Historical audit limitations (superseded by milestone results)

- Before documentation creation, git status was clean.
- Hallmark URL render attempt reported no puppeteer-core locally, globally or via HALLMARK_PUPPETEER. No rendered screenshots were inspected.
- Responsive appearance, computed contrast and real keyboard interaction remain unverified; previous conclusions on these are source-based.
- Build and ESLint have not been run for this documentation-only milestone. No application implementation has changed.
- A prior audit launched npm run dev; its current process/port state must be checked before reusing it. Do not assume an earlier session is still running.

## Historical audit findings (resolved items tracked below)

- High: unassociated form labels; dialog semantics/focus management absent; missing reduced-motion fallback; small icon controls and navigation state semantics.
- High: dashboard pipeline bars use count × 20 capped at 100 without an explained denominator; recommendations include fixed copy; profile uses a 20-skill goal. Preserve definitions pending product decisions.
- Medium: repeated gradients, nested cards, glass panels, hover scaling and rotation; broad default palette without semantic tokens.
- Medium: horizontal navigation and page-header flex rows may crowd narrow screens; requires rendered verification.
- Medium: dashboard elements appear clickable without corresponding actions; functional text sizing and contrast need measurement.
- Low/house rules: Hallmark stamp, punctuation and token bookkeeping findings. Do not prioritize these over user-facing accessibility.

## Original pending plan (superseded)

1. Await authorization for implementation or a separately scoped library exploration. Almanac foundation is approved; do not repeat theme selection.
2. Establish authorized browser validation tooling; capture baseline if file creation is allowed.
3. Implement shared system and shell, then individual screens, only when authorized.
4. Validate each milestone and update this file plus HANDOFF.md before continuing or stopping.

## Adapted specification milestone

- User approved Almanac as a foundation, not a literal website reproduction.
- Finalized typography roles, color baseline, spacing, surfaces, screen guidelines, responsive rules, accessibility and restrained motion in DESIGN_PLAN.md.
- Recorded later evaluation of React UI libraries, Motion for React, Lenis and custom CSS effects. No candidates installed or selected.
- Only DESIGN_PLAN.md, REDESIGN_PROGRESS.md and HANDOFF.md changed in this milestone; application implementation remains pending for every component.
- Documentation reviewed for consistent approval and next-task state. No build, runtime, contrast or browser validation performed; specification values require future rendered checks.


## Environment readiness and baseline check

- Read all four continuity documents; Almanac specification remains approved and no redesign implementation has started.
- Git at entry: AGENTS.md, DESIGN_PLAN.md, REDESIGN_PROGRESS.md and HANDOFF.md were untracked. No tracked staged or unstaged changes. Preserved all four; only progress and handoff updated in this milestone. These documents must be included in any eventual repository commit for transferability; no commit performed.
- Node v24.4.1 available. Global npm modules directory: C:/Users/User/AppData/Roaming/npm/node_modules.
- npm ls puppeteer-core puppeteer --depth=0 and its global equivalent both returned empty. Node cannot resolve either package locally. HALLMARK_PUPPETEER and CHROME_PATH are unset.
- Chrome exists at C:/Program Files/Google/Chrome/Application/chrome.exe, version 158.0.8127.108. Edge exists at C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe, version 158.0.4370.61. Chrome is a default path in the installed Hallmark renderer; Edge can be selected explicitly via CHROME_PATH. Browser launch compatibility was not tested because the driver is missing.
- Static command ran: node <hallmark>/scripts/sloplint.mjs src --scope app --genre modern-minimal. Result: 27 FAIL, 3 REFLEX, 19 WARN across nine files. Findings indicate the existing baseline, not a broken audit tool or an Almanac adaptation acceptance verdict.
- URL rendering command invoked with --render --url http://127.0.0.1:5173/. Static checks completed; renderer explicitly reported no puppeteer-core found locally, globally or via HALLMARK_PUPPETEER. No render pass claimed.
- Independent HTTP probe of 127.0.0.1:5173 failed. Earlier command-session metadata is not evidence of a reachable server. No new server started because rendering is blocked first.
- Desktop (1440), tablet (768) and mobile (375) screenshots NOT captured. Hallmark's browser tooling is unavailable. No screenshots, build outputs or dependency installs created.
- Only documentation checks and static audit ran; build/lint, contrast, interactive and responsive browser validation remain pending.

### Exact recovery procedure — installation requires authorization

Run in PowerShell only after installation is authorized:

```powershell
npm install --global puppeteer-core
$env:CHROME_PATH = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
```

This keeps project package.json and package-lock.json unchanged. Puppeteer Core needs an existing compatible browser; it does not supply one. Node and Chrome are already present. Select/check driver-browser compatibility at installation time rather than assuming the latest driver works with every browser. No React UI or animation libraries are needed for this task.

Then from the repository, start the server in a separate terminal and confirm the printed URL is reachable:

```powershell
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

In another terminal, use the installed skill path (rediscover it on other machines):

```powershell
$hallmarkDir = 'C:\Users\User\.agents\skills\hallmark'
node "$hallmarkDir\scripts\sloplint.mjs" src --scope app --genre modern-minimal --render --before --url http://127.0.0.1:5173/
```

The renderer checks widths 320, 375, 414, 768, 1024, 1280, 1440 and 1920 and writes baseline artifacts under .hallmark. Inspect for splash-only captures. All four views share the same URL and require navigation clicks, so a URL-only run does not prove tracker/journal/profile coverage. Complete those views at 1440/768/375 in an isolated browser context using existing sample data; do not clear the user's storage. Record screenshots and actual validation separately. Check for existing baseline files before rerunning --before to avoid overwriting prior evidence.

## Browser baseline completed (supersedes earlier tooling blockers)

- Global Puppeteer Core now resolves and Chrome launches outside the sandbox. CHROME_PATH was not inherited in this tool process, so the known Chrome executable was passed explicitly. No dependencies installed by the agent.
- Port 5173 was occupied but unreachable. Started Vite on 5174 inside sandbox; external Chrome could not reach it. Started accessible Vite on 5175 outside sandbox. Current baseline URL: http://127.0.0.1:5175/. Server left running for review; verify process/URL on resume.
- Hallmark --before attempt at 5174 recorded static-only before.txt/before.json (26 FAIL, 3 REFLEX, 19 WARN) but Chrome launch failed in sandbox. Do NOT treat those records as complete rendered coverage.
- Hallmark --render succeeded at 5175 outside sandbox: five screenshots in .hallmark/shots; 28 FAIL, 3 REFLEX, 19 WARN including a splash overflow finding. Automatic render sampling hit startup splash; these are not the definitive four-view baseline. Nonzero exit reflects findings, not renderer unavailability.
- Definitive baseline: .hallmark/baseline-views-1796913732970/ contains 12 full-page PNGs plus results.json. Filenames: {dashboard,tracker,journal,profile}-{desktop-1440,tablet-768,mobile-375}.png. Viewports: desktop 1440x900, tablet 768x1024, mobile 375x812, DPR 1.
- Used isolated headless Chrome, waited for nav after splash, clicked each existing view control, waited 1200ms before capture, and confirmed each main heading. No real browser profile/storage reused and no app data seeded or changed through forms. Observed zero applications/skills and default Alex Johnson profile: these are EMPTY-STATE baselines, not populated-record coverage. No uncaught page errors during capture.
- Visually inspected all 12 PNGs. Desktop and tablet document widths equal viewport widths. Mobile scroll widths: Dashboard/Tracker/Journal 604px, Profile 606px against a 375px viewport. Full-page screenshots include overflowing content; their image width does not mean the viewport was larger.
- Confirmed visible issues: navigation extends offscreen on mobile; tracker title/action crowd and wrap; profile actions wrap and avatar compresses. Repeated gradient/card styling visible across desktop/tablet. No fixes made.
- Remaining validation: populated records, forms/dialogs, keyboard behavior, contrast, reduced motion and loading/error cases. Fresh startup unexpectedly showed empty lists despite source sample-data branches; investigate separately without silently repairing behavior.
- Added baseline artifacts and updated progress/handoff only. No application source/style/configuration/dependency modifications. Hallmark generated .hallmark/.gitignore; ignored shots/before records require explicit inclusion or archive when transferring artifacts. View baseline directory is not covered by those ignore patterns.

## Milestone 1 — shared Almanac shell completed

- Modified src/index.css: semantic color/font/spacing/border/radius/surface tokens; Google Fonts CSS with swap/fallbacks; base Hanken typography; optional narrative/numeric utilities; flat responsive shell; global focus and reduced-motion rules. Existing page utility styles retained.
- Modified src/components/Layout.tsx: flat brand/header, responsive four-destination navigation, aria-current, hidden decorative icons, explicit button types and skip-to-content link. Same props, handlers and destinations.
- Updated DESIGN_PLAN.md with implementation authorization, font delivery and responsive navigation decisions. Updated this file and HANDOFF.md. AGENTS.md unchanged.
- No page components, App/data code, package manifests or Firebase-related files changed. No Firebase references found in inspected src/package.json; no integration was added or removed. No UI/animation packages installed.
- npm run build PASS (outdated caniuse-lite warning only); npx tsc -b PASS; npm run lint PASS. Generated untracked TypeScript build-info artifacts removed after checks.
- Hallmark static and URL render: 18 FAIL, 1 REFLEX, 20 WARN; no Floor failures in changed Layout/CSS. Remaining failures belong to deferred page/splash components. Changed-file warnings: long brand label, heading balance, selection theming. Scope restriction takes precedence over fixing unrelated pages. Hallmark auto-captures remain vulnerable to splash timing; use post-splash checks below.
- Browser results: .hallmark/milestone-shell-1796914088901/results.json plus 12 PNGs. All four views fit 320/375/768/1440/1920 widths, measured with overflow clipping temporarily disabled. Mobile now 375px versus baseline 604–606px. No page errors; Hanken font availability confirmed.
- Keyboard Enter activated Dashboard and focus outline was solid; reduced-motion computed transition 0s and animation none. Visually inspected dashboard desktop/mobile and profile mobile captures. Full screen-reader/contrast/long-data/form/dialog testing is not claimed.
- Remaining: page-specific gradients/cards, analytics definitions, form/dialog accessibility, wrapped page actions and compressed profile avatar. Empty-state captures do not cover populated content. Google Fonts requires network for intended faces; fallbacks cover unavailable fonts. No data handling repairs attempted.
- Next: review this milestone; await a separately authorized page milestone. Do not redesign remaining pages automatically.

## Milestone 2 — Dashboard completed

- Changed Dashboard.tsx and appended Dashboard-scoped styles to index.css. No other component, data/persistence code, dependencies or integrations changed. Preserved milestone 1 changes and untracked artifacts.
- Replaced repeating cards/gradients/decorative motion with ruled metrics, a dominant semantic pipeline table and quieter recent skills/guidance. Pipeline count calculations preserved; corrected bar scaling explicitly authorized: count / total. Includes Rejected; empty denominator yields N/A, not a misleading percentage.
- Retained skill count, seven-day date filter (including its existing future-date behavior), current interview count, last-five-added order and original suggestion content. Suggestions labeled static; actual skills count moved out of guidance. No new AI functionality.
- Build, tsc -b and ESLint PASS. Build retains outdated caniuse-lite warning. Generated TypeScript build-info files removed.
- Hallmark static and browser-render: 7 FAIL, 1 REFLEX, 16 WARN. Remaining Floor findings are in deferred pages/splash, not Dashboard/shared CSS. Shared CSS warnings include the linter's --color-accent-ink convention (our token is --color-on-accent; bars carry no overlaid text), heading balance and selection styling. No whole-app compliance claimed. Automatic URL captures may still sample splash.
- Actual Dashboard/Layout imported into an isolated in-memory browser fixture; no app source or persistent storage altered for validation. Empty and populated fixtures captured at 320/375/768/1440/1920px in .hallmark/dashboard-m2-1796914397774/ (10 PNGs and results.json). Initial harness import failed (createRoot export shape); corrected harness succeeded.
- Populated fixture: 10 applications (6 Applied, 2 Interview, 1 Offer, 1 Rejected), 6 skill entries (2 within seven days). Metrics 10/6/2/2; bars/shares 60/0/20/10/10; recent list has 5 entries including a long title. Empty state: four zero metrics, zero bars, N/A shares, no recent entries. All widths fit with clipping disabled; no page errors. Reduced-motion bar animation is none. Results normalized to exclude hidden original app root values; screenshots are the visible fixture.
- Visually inspected populated desktop/320px and empty 375px; no clipping or text collisions in these Dashboard captures. Semantic table headers/caption, text values and section labels expose data without relying on color. Noninteractive rows no longer pretend to be buttons. Shared keyboard/focus behavior unchanged from milestone 1. Full screen-reader/contrast audit not claimed.
- Outstanding: original persistence/sample-start issue and date-filter edge behavior intentionally untouched; remaining pages retain their prior design/accessibility issues. Do not continue to other pages without user scope.

## Milestone 3 — InternshipTracker completed

- Preserved Codex's Almanac-aligned `src/components/InternshipTracker.tsx` and `src/index.css` register-style layout, accessible form labels, status icons/badges, native `<dialog>` delete confirmation, and live-region announcements.
- Fixed `react-hooks/exhaustive-deps` warning in `src/components/InternshipTracker.tsx` by capturing `addRef.current` inside the delete-dialog `useEffect` before cleanup.
- Browser validation (isolated headless Chrome via `puppeteer-core`, `.hallmark/tracker-m3-validation/results.json` + 8 PNGs):
  - Verified all five statuses (`Applied`, `Shortlisted`, `Interview`, `Offer`, `Rejected`).
  - Verified Add, Edit, Delete, and `Move Forward` (`Applied` -> `Shortlisted` -> `Interview` -> `Offer` -> disabled `Final`; `Rejected` also disabled).
  - Verified form open focus (`#application-company`), delete `<dialog>` open focus (`Cancel`), Escape dismissal, and focus restoration to the delete trigger button.
  - Verified empty, populated, registration-form, and delete-dialog states with zero page or console errors.
  - Verified responsive layouts at `320`, `375`, `768`, `1440`, and `1920px` (`scrollWidth === innerWidth`, no horizontal overflow).
- `npm run build` PASS (outdated `caniuse-lite` warning only), `npx tsc -b` PASS, `npm run lint` PASS (0 errors, 0 warnings).

## Historical record: Current resolved and outstanding state

Resolved: shared mobile nav overflow, keyboard focus/reduced motion; Dashboard pipeline scaling/static-guidance distinction; Tracker labels/modal accessibility. Browser tooling is installed and functioning. Old audit limitations above describe the original baseline, not current state. Outstanding: Splash design/accessibility, existing sample-data/persistence behavior, full screen-reader and contrast audit. Profile milestone 5 is completed below. ATS Resume Analyzer remains proposed only.


## Milestone 4 completed — 2026-12-11

- Changed SkillJournal.tsx and appended Journal-only CSS; reused existing tracker button/form/dialog primitives without changing Tracker. Preserved date-descending sorting, all category counts/filters, callback contracts, proficiency/time fields and all recommendation rules. Static guidance label distinguishes rule selection from AI generation.
- Accessible associated labels, native range, pressed filter state, result announcement, native modal with explicit Tab wrapping, Escape dismissal, initial Cancel focus and trigger/fallback restoration. Cancel retains existing form draft behavior.
- Build, TypeScript and ESLint pass after final focus-wrap change. Browserslist stale-data warning remains. Hallmark static: 4 FAIL, 1 REFLEX, 12 WARN (deferred Profile/Splash findings); no browser Hallmark run claimed for this milestone.
- Isolated stateful real-component harness: .hallmark/journal-m4/validate.cjs and results.json; 20 screenshots for empty/populated/form/dialog at 320/375/768/1440/1920. All widths fit with clipping disabled. All eight filters, descending dates, add with 3.5 hours/level 4, delete, Escape/focus return, Shift-Tab wrapping, all three rule branches, reduced motion and absence of page errors passed. User storage untouched. Initial harness Shift-Tab syntax corrected; subsequent native focus wrap failure fixed in component and rerun passed.
- Visually inspected populated desktop/mobile, mobile form and dialog. No full screen-reader or computed contrast certification claimed. Profile/Splash, persistence sample-start issue and Dashboard date edge behavior remain deferred.
- Updated DESIGN_PLAN.md, this file and HANDOFF.md; marked obsolete audit findings as historical. ATS Resume Analyzer is only proposed. No new dependencies, services or AI integrations. No Milestone 5 work.

## Milestone 5 completed — 2026-12-11

- Modified src/components/Profile.tsx and appended Profile-scoped src/index.css rules. Dossier sections: identity, contact, education, grouped skills, career summary/insights, JSON export. Shared controls/tokens reused; no completed page changed.
- Approved draft editing: all ten fields editable; Cancel discards, Save validates/persists atomically, reopen/reload retains saved values. Name required; other fields optional; supplied email/web links checked, scheme-less social URLs supported. Invalid saved links render as text. Associated labels, field errors, alert/status announcements, focus entry/return, keyboard controls and storage-error recovery.
- Preserved defaults, key, calculations (including current Interview percentage and fixed 20-entry target), duplicate skill entries/categories, export keys and dated filename. Profile no longer writes storage on mount; malformed legacy fields are normalized in memory and only saved explicitly. App/skill storage ownership unchanged.
- npm run build, npx tsc -b, npm run lint PASS; existing outdated caniuse-lite warning only. No dependencies installed.
- Browser: isolated Chrome using actual Profile and Layout; .hallmark/profile-m5/validate.cjs, results.json and 20 screenshots (empty, errors, editing, populated-long at 320/375/768/1440/1920). All widths fit with overflow clipping disabled. Initial long-content grid failure fixed and rerun passed. Initial sandbox Chrome launch failed; external launch succeeded.
- Verified all ten values, draft isolation, cancel/reopen/save/reload, unchanged internship/skill storage in fixture context, email/social hrefs, malformed types/numeric legacy year, failed storage writes retaining draft, original metric results, labels, validation focus, Tab, focus outline and reduced motion. No page errors. Export Blob/filename intercepted and asserted; OS download UI and external destination availability not tested. Real user storage untouched.
- Inspected representative desktop, mobile editing and tablet long-content captures. Full screen-reader/contrast certification and cross-browser testing remain pending. Hallmark static/render commands not rerun in this milestone; previous counts are historical.
- Updated DESIGN_PLAN.md, REDESIGN_PROGRESS.md and HANDOFF.md. ATS/document upload/AI features remain unimplemented. No further milestone started.

## Milestone 5.1 — accessibility corrections and verification closure (2026-12-11)

- Targeted source changes only: src/components/Profile.tsx and src/index.css. Reduced-motion rules now exclude skip-link from the transform reset and no longer hide it with visibility. Tab access and focus reveal retained without animation.
- Statistics explanations moved inside their matching dd elements; typography preserved. Profile now has h1 and h2 sections without Layout changes. Invalid submission records a pending focus target, then focuses it in an effect after error descriptions commit. Existing Save/Cancel live regions and focus restoration retained.
- Build, TypeScript (tsc -b), ESLint and git diff --check PASS. Existing caniuse-lite warning only. No dependencies, manifests, App, types or other page implementations changed.
- Real production app tested in Chrome 158.0.8127.108 and Edge 158.0.4370.61, isolated browser storage seeded with five applications (all statuses) and seven skills (all categories). Navigation actually switches all four views. Records survive Profile save/cancel and reload. Actual JSON file downloaded and checked for original keys, populated arrays, saved profile and dated filename. Zero page errors. This run is navigation/display/persistence regression, not a repeat of every Tracker/Journal CRUD scenario; earlier CRUD evidence remains historical.
- At 320/375/768/1440/1920, all four populated views and Profile editor fit with clipping disabled, including long Profile name/email. Skip-link Shift-Tab from brand, Enter to main and hidden-offscreen after blur passed in both browsers, all widths, both motion preferences (20 combinations). Error focus listener confirmed aria-describedby target text existed at focus; Save/Cancel focus and status DOM verified. No actual screen-reader speech verification claimed.
- Computed styles converted through browser sRGB canvas, WCAG relative-luminance formula; identical ratios in both browsers: muted 8.92, link 7.30, link hover 9.96, primary 8.00, primary hover 10.91, selected nav 6.79, nav hover 16.04, error text 8.88, input border 5.34, focus outline 7.71. All sampled text exceeds 4.5:1; sampled borders/focus exceed 3:1. Not whole-app WCAG certification.
- Evidence: .hallmark/profile-m51/validate.cjs, skip-link.cjs, chrome.json, edge.json, chrome-development.json, edge-development.json, skip-link.json, ten browser/width PNGs and two actual JSON downloads. Chrome mobile screenshot inspected. Optional scripts use globally available Puppeteer and machine-local browser paths; port 5178 production default, AUDIT_URL override for main script. No real user browser/storage touched.
- IMPORTANT pre-existing issue reproduced in BOTH browsers on Vite development server: React StrictMode startup replaces seeded internship/skill arrays with empty arrays. Development evidence retained separately; production preview preserves arrays and passes. App.tsx was not fixed under this narrow scope. Avoid using real data in dev until separately repaired; authorize initialization/persistence fix next.
- Firefox executable absent from standard Program Files locations; not tested or installed. Screen-reader speech, comprehensive accessibility-tree audit and full WCAG conformance remain outstanding. Corrections are complete and production browser checks pass; unconditional sign-off withheld because of development data-loss regression and assistive-technology limitations.

## Startup persistence fix — verified 2026-12-11

This supersedes earlier sample-start/data-loss warnings: the startup overwrite is fixed.

- Exact trace: initial internships/skills state is []; mount hydration reads saved records and schedules state updates; persistence effects from that same initial render write [] before updates commit. In development, StrictMode replays mount effects and hydration reads those overwritten arrays, so emptiness wins. Production also wrote transient [], but its queued populated update restored data. No cleanup deletes records; legacy migration was not the cause. Evidence: .hallmark/persistence-fix/before.json.
- Only application file changed: src/App.tsx. storageReady state gates persistence until hydration and loaded datasets commit together; initialized ref prevents mount-effect replay from repeating initialization/migration. Persistence compares serialized current storage before writing, avoiding redundant writes. StrictMode remains enabled. Sample contents, CRUD handlers, keys, types, migration copy/remove and new-key precedence unchanged. Profile/page designs untouched.
- npm run build, npx tsc -b, npm run lint and git diff --check PASS; only existing caniuse-lite warning. No dependencies/manifests changed.
- Chrome and Edge: dev 5177 and production 5178 all pass six isolated scenarios each (24 total): populated arrays, missing keys/sample defaults, deliberately empty arrays, legacy-only migration, new-key precedence when legacy exists, malformed JSON/non-array fallback. Each scenario also reloads and verifies persistence. Existing populated/empty arrays cause zero startup writes; fresh/malformed/migration cause exactly one write per destination; migration removes each old key once. Reload causes zero writes. Storage trace confirms initialization does not repeat under StrictMode.
- In each browser/mode, actual UI internship add/edit/delete and skill add/delete pass, original records remain deeply equal; Profile save and reload preserve both datasets; actual JSON download contains exact populated arrays, saved profile and original dated filename. Skill editing is not an existing feature and was not invented. Zero page errors.
- Edge initially closed between isolated contexts after first populated test; test harness now keeps a blank tab alive, and full Edge matrix reran successfully. This was a tooling interruption, not a reported application error.
- Added .hallmark/persistence-fix/trace.cjs, before.json, validate.cjs, four browser/mode result JSON files and four actual downloaded test exports. Scripts use optional global Puppeteer and local installed browser paths; AUDIT_BROWSER selects one browser. No real user data touched. HANDOFF updated only after full successful verification.
- Limitations: this prevents future overwrites; already erased data cannot be recovered automatically. Existing quota/blocked-storage handling in App, malformed-storage fallback behavior, and multi-tab synchronization remain unchanged. Actual screen-reader/Firefox testing still outstanding from accessibility work. No Milestone 6 started.

## Storage resilience hardening — verified 2026-12-11

- Application changes limited to src/App.tsx and new src/utils/storage.ts. Previous StrictMode initialized ref/storageReady state gate retained. No page, Profile, schema, key, dependency or design changes.
- Root causes: unguarded storage getter/read/write/migration calls could throw before main content rendered; array-only validation allowed null/invalid entries into components that require typed records.
- Collection reads, writes and migration are guarded. Read failure enters in-memory mode without assuming missing keys or installing sample records over inaccessible data. Write failure pauses automatic saving for that collection and retains current state. Persistent accessible warning explains export-before-reload and recovery. Profile retains its existing failed-save behavior; no false saved message introduced.
- Validators require record objects, all interface-required string fields, known statuses/categories and finite numeric skill proficiency/time. Optional companyWebsite must be string when supplied. No new URL/date-format/range/nonempty-string restrictions; extra fields and historical fractional hours are preserved. Invalid records are excluded from live state, valid records retained. Malformed JSON/non-array data renders safely. Any damaged collection is write-protected for the session, including during CRUD; original raw data remains unchanged.
- Valid CareerTrack migration retains current-key precedence and copy-before-remove behavior. Damaged legacy collections are not migrated/deleted. Migration write/remove failures preserve recoverable copies and loaded valid records. Persistence baseline checks also pause saving if stored content unexpectedly changes externally; this is overwrite protection, not full cross-tab synchronization.
- Recovery: export currently loaded/in-memory records from Profile before reload; this export does not contain invalid/unreadable originals. Back up original browser storage separately, repair the affected key or restore storage access, then reload. No reset/delete/retry action added; protected edits are intentionally not persisted automatically.
- Build, TypeScript, ESLint and git diff --check PASS; existing caniuse-lite warning only.
- Chrome and Edge, development and production: 15 scenarios per combination (60 PASS): normal, fresh, explicit empty, blocked localStorage getter, read failure, write failure, malformed JSON/non-array, null entries, invalid objects, mixed valid/invalid, legacy migration, current precedence, damaged legacy, migration write failure and migration removal failure. Each includes main-view rendering, in-memory adds, export payload/name and reload assertions. Original raw keys compared exactly in protected cases; zero page errors. Splash timers shortened only inside isolated test contexts.
- Existing normal-path regression rerun: populated records, legacy migration and precedence in both browsers/modes (12 PASS), including internship add/edit/delete, skill add/delete, Profile save/reload isolation and actual downloaded JSON. No real user storage touched. Evidence under .hallmark/storage-resilience/: validate.cjs, eight browser/mode report JSON files and four regression download directories. Existing persistence-fix script was evaluated with scenarios restricted and output redirected to this evidence directory; malformed fallback assertions in that old script are now historical and intentionally incompatible with protected recovery.
- Remaining limitations: no automatic repair/import of damaged data, no reconstruction of previously lost records, no full cross-tab merge or retry, no actual screen-reader certification. Existing unrelated Tracker focus, Dashboard future-date and Splash issues remain outside scope. No Milestone 6.


## Historical record: Milestone 6 — current authoritative state (2026-12-11)

Milestones 1–5, 5.1 and storage resilience remain implemented. Milestone 6 stabilization is implemented with the automated checks below passing; actual assistive-technology speech and Firefox remain unverified. No further milestone is authorized. Earlier sections below are historical where they conflict with this section.

Changes this milestone:
- src/components/InternshipTracker.tsx: dynamic visible/enabled focusable lookup and explicit Tab/Shift+Tab wrap for the existing native delete dialog; no-control dialog fallback. Existing Escape, Cancel, trigger restoration, deletion fallback and CRUD preserved. Page/section/record heading semantics corrected.
- src/components/Dashboard.tsx and new src/utils/activityDates.ts: strict date-only validation and inclusive local-calendar today-minus-six through today metric; future/older/invalid/missing dates excluded; metric explanatory text updated. Page and subsection headings corrected. All other calculations and recent-entry order unchanged.
- src/components/SkillJournal.tsx: page/section headings corrected, visually hidden learning-register h2 and recommendation h3. No handler, filtering or recommendation rule changes.
- src/index.css: corresponding heading selectors retain sizes; new section selector excludes Profile; Journal recommendation headings retain inherited body size. No design token changes.
- DESIGN_PLAN.md: records approved seven-local-date definition, superseding historical weekly-filter limitation.
- REDESIGN_PROGRESS.md and HANDOFF.md: this status and evidence.
- .hallmark/milestone6/: optional validation harnesses, JSON results, date output and test JSON downloads. No package/config/dependency changes.

Executed validation:
- Production build passes; existing outdated caniuse-lite warning only. npx tsc -b (app and node configs), npm run lint and git diff --check pass. Git reports existing LF/CRLF normalization notices.
- dates.cjs: 192 assertions across UTC, Asia/Kolkata, America/New_York and America/Los_Angeles; today/yesterday/six-days-ago included, seven-days-ago/tomorrow/far future/invalid/missing excluded; month/year and spring/fall DST boundaries included. dates-results.txt captures output.
- browser.cjs / browser.json: Chrome and Edge, dev 5177 and fresh production build on preview 5178; 20 browser/mode/width combinations and 80 page-width checks. Widths 320, 375, 768, 1440, 1920. Exactly one main h1 on each view; no horizontal document overflow with html/body overflow clipping disabled. Repeated backward/forward dialog wrapping, Escape and Cancel restoration, and successful-delete fallback to Add button pass. No page errors. Final run follows final CSS build.
- extra.cjs / extra.json: both browsers/modes show weekly metric 3 for three included and three excluded date entries. An injected extra enabled dialog control participates in wrapping; hidden/disabled controls do not. Reduced-motion skip link is visible on focus and Enter moves focus to main-content.
- regression.cjs / four browser-port JSON reports: 20 populated/fresh/empty/legacy/precedence startup and reload scenarios pass, zero page errors. Includes internship add/edit/delete, skill add/delete, Profile Save/reload preserving collections, actual JSON downloads with expected payload and internlog-export-YYYY-MM-DD.json filename. Navigation uses real view buttons. StrictMode remains enabled. Isolated browser contexts only; test-only splash timer acceleration. First regression attempt disconnected after Chrome dev populated passed; complete rerun passed all cases. Obsolete destructive-malformed assertion excluded, as required by current storage recovery policy.

Boundaries and limitations:
- No App, storage helper, Profile, Layout, Splash, types, package manifest or configuration source changes in this milestone. Prior uncommitted contributor changes remain; nothing staged or committed. Build refreshed generated dist/cache output.
- Browser automation establishes DOM focus, not screen-reader speech or full accessibility conformance. No screen reader or Firefox run. No pixel-diff visual certification, exhaustive long-content matrix, or repeated storage-failure injection suite this milestone; existing failure-policy source remains untouched and prior evidence remains historical.
- Optional browser harnesses use already installed global Puppeteer Core and local Chrome/Edge fallback paths; adapt paths/ports on another machine. They are not application prerequisites. Re-run dates with node .hallmark/milestone6/dates.cjs; browser/regression/extra scripts require running dev and built preview servers.

Exact next task: review Milestone 6 diff and evidence; manually verify announced dialog names/focus with an actual screen reader, and test Firefox if available. Obtain separate authorization for any future feature or Splash work. ATS remains proposed only, not implemented. Do not restart completed milestones.
