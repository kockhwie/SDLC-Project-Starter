# Decision: Multi-page Software Project Delivery Guide dashboard
- **ID:** DEC-003
- **Date:** 2027-01-01
- **Status:** Approved
- **Decision owner:** PM
## Context
The lifecycle label alone can make the guide sound like a traditional sequential SDLC. Teams need help distinguishing lifecycle responsibilities, delivery approaches and project evidence, while keeping the five-phase map and small-project option.
## Decision
- Present the guide as a multi-page Software Project Delivery Guide dashboard.
- Include overview, approach helper, five phases, project documents, decisions/discussions and release notes.
- Use Bootstrap 5.3.3 from jsDelivr for the initial dashboard build.
- The approach helper provides a transparent starting recommendation with reasons and tradeoffs; it is not a validated scoring system and does not automatically select a methodology.
- Integrate the role-by-phase guide and templates as `roles-and-templates.html`, linked from every dashboard page.
- Preserve `universal-sdlc-field-guide.html` as a redirect for older links and bookmarks.
## Consequences
- The dashboard needs internet access for Bootstrap CSS and JavaScript. Local/offline Bootstrap can be considered after review.
- The role guide retains its existing role tasks, phase assignments, document templates and saved role/phase choices under a new visual theme.
- The team should review the recommendation wording and page usability with a newcomer before treating its heuristics as settled.
