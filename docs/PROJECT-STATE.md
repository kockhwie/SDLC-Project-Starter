# Project State

> Keep this file concise. Update it when the stage, approved scope, decisions, blockers, or next actions change.

## Project
- **Name:** Universal SDLC Interactive Field Guide
- **One-line purpose:** Provide a portable, offline interactive reference for human-led and AI-assisted software projects across the lifecycle.
- **PM / decision owner:** Requesting user
- **Last updated:** 2026-12-24

## Current position
- **Lifecycle stage:** Implement — standalone guide delivered; further review and refinement can iterate through the relevant lifecycle activities.
- **Gate status:** No gate approval recorded. This file does not infer approval from delivery or checklist completion.
- **Overall status:** Guide redesigned with the user-approved editorial dashboard direction; review remains open.

## Confirmed
- The requested deliverable is one offline HTML file with embedded CSS and vanilla JavaScript.
- Required scope includes ten lifecycle stages, role explorer, deliverable register, approval gates, scaling, readiness checklist, AI-assisted operating model, glossary, and print support.
- The methodology must be portable, iterative, risk-proportionate, and preserve human approval authority.
- Follow-up feedback asked for a single Overview hero, a Stage submenu, clearer common industry terminology, Stage links from role details, and combined role selection.

## Assumptions
- The repository root is an appropriate location for the reusable guide.
- Checklist persistence in local browser storage is useful; it is optional and guarded for browsers that disallow it.

## Open questions
- None block delivery. Any future content or visual preferences can be handled as review feedback.

## Approved scope
- Build the standalone field guide described in the user's supplied master prompt.

## Decisions
- The ten stages and Gate 0–8 model are represented in the guide as requested.
- No framework, build process, backend, external dependency, or technology-specific SDLC assumption was introduced.
- UI/UX Pro Max generated and persisted the documentation-focused design system at `design-system/universal-sdlc-field-guide/MASTER.md`; its offline-safe tokens and guidance are applied in the HTML.
- The user later specified an editorial fintech direction; the Master now records this superseding direction: warm off-white, deep slate, emerald accent, Georgia display type, sans-serif reading type, and monospace/tabular data.

## Risks and constraints
- Printed output is a browser print layout and may vary slightly by browser.
- Role participation is presented as a practical default map; actual team assignment should follow project context and risk.

## Current work
- `universal-sdlc-field-guide.html` contains the guide and its client-side interactions. The hero appears only under Overview; the Stage walkthrough has direct links for all ten stages.
- The Role Explorer presents one role per row with separate Primary Stages, Supporting Stages, and Core Responsibilities columns. Stage labels are descriptive and link to the Stage walkthrough. Developer and Technical Lead involvement begins early.
- The Deliverable Register now includes a Documentation Plan. It reports catalog counts and groups candidate artifacts into prior-stage inputs, current-stage drafts/updates, exit reviews, ongoing records, or role-start references.
- The updated embedded JavaScript syntax check passed. Full browser visual verification remains outstanding.
- UI/UX Pro Max design-system generation completed with Python 3.15; the design system is persisted in `design-system/universal-sdlc-field-guide/`.
- The full stylesheet was replaced and the Overview received four summary metrics. Existing IDs, data attributes, form hooks, and JavaScript handlers were preserved.

## Next permitted actions
1. Review the HTML in a browser and adjust content or interaction details from feedback.

## Blockers
- None.

