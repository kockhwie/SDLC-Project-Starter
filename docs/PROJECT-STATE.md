# Project State

## Project
- **Name:** Software Project Delivery Guide
- **Purpose:** Multi-page reference to help software teams choose a delivery rhythm, cover lifecycle work and scale project evidence.
- **PM / decision owner:** Requesting user
- **Last updated:** 2027-01-01

## Current position
- **Phase:** Build (dashboard and role guide refresh).
- **Milestones:** No approval recorded.

## Approved scope
- Responsive multi-page static dashboard using Bootstrap 5.3.3 from jsDelivr. Internet access is currently required for Bootstrap styling and interactive navigation.
- Dashboard destinations: overview, approach helper, five phases, documents, decisions/discussions and release notes.
- Role-by-phase guide and document templates are integrated in `roles-and-templates.html`; `universal-sdlc-field-guide.html` redirects to the renamed page.
- Five phases, M1 to M5 (see `docs/decisions/DEC-001-five-phases.md`).
- Role selection, search, team map, documents with templates, terms, small-project set including HLD (see `docs/decisions/DEC-002-small-set.md`).
- Replaces the earlier ten-stage, Gate 0-8 scope.

## Open items
- Test on the PM's own phone and PC browsers, including print.
- Role assignments, document owners and templates are suggested defaults awaiting team review.
- Test dashboard navigation and layout on phone and desktop; review with 2–3 team members including a newcomer.
- Decide whether to keep the CDN dependency or bundle Bootstrap locally to restore offline use.
- Review the role assignments and document templates with 2–3 team members including a newcomer.
- `design-system/universal-sdlc-field-guide/MASTER.md` still describes the earlier colours and fonts.

## Next action
- Have two or three team members, including a newcomer, try the dashboard and record confusing recommendations or missing work.
