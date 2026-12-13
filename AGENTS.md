# InternLog agent instructions

These instructions apply to Codex, Antigravity and other agents working in this repository.

## Start and finish

- Read AGENTS.md, DESIGN_PLAN.md, REDESIGN_PROGRESS.md and HANDOFF.md before continuing work. Inspect the current code and git status; documentation is context, not a substitute for checking changes.
- Update REDESIGN_PROGRESS.md and HANDOFF.md after each meaningful implementation milestone and before stopping. Record exact files, completed and pending work, actual validation outcomes, unresolved issues and the next task.
- Record approved design decisions in DESIGN_PLAN.md; explicitly distinguish proposals from approvals. Never rely solely on chat history.
- Preserve other contributors' changes. Do not reset, delete or overwrite unrelated work.

## Constraints

- Preserve application functionality, existing content, integrations, data and design requirements during visual work. A design audit does not authorize implementation.
- Preserve localStorage keys, legacy migration, component contracts, handlers and export behavior. Do not clear real user data during validation.
- Do not silently change analytics definitions or sample content to satisfy a design rule; document the issue and obtain a product decision.
- Keep workflows portable: no required absolute machine paths or dependence on a particular agent's chat, plugin or globally installed skill. Record optional tooling and prerequisites.

## Existing conventions

- React 18, TypeScript, Vite 5, Tailwind CSS 3 and lucide-react.
- Functional components in src/components; shared types in src/types; App.tsx owns application and skill state and view selection. Profile owns profile persistence.
- Follow existing typed props, imports and formatting. Prefer the existing icon library and dependencies.
- Navigation currently switches React state, not URL routes. Preserve destinations and behavior unless a change is approved.
- Styling uses Tailwind utilities and src/index.css. New design conventions must follow the approved DESIGN_PLAN.md.

## Validation

- Available commands: npm run dev, npm run build, npm run lint. No test script is currently defined.
- For implementation milestones, record relevant build/lint outcomes and manual checks; never claim a check passed unless run.
- Visual validation should cover all four views, forms, dialogs, empty states, keyboard navigation, reduced motion and desktop/tablet/mobile widths. Distinguish source inference from browser observation.
- Hallmark is optional machine-local tooling. Its render/record modes may write artifacts; do not run them during a no-file-creation audit. Never install dependencies without appropriate task authorization.
