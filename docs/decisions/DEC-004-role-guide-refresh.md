# Decision: Refresh and rename the role and template guide
- **ID:** DEC-004
- **Date:** 2027-01-01
- **Status:** Approved
- **Decision owner:** PM
## Context
The standalone role and template page looked visually disconnected from the new Software Project Delivery Guide dashboard, and its filename no longer described its purpose clearly.
## Decision
- Restyle it with the dashboard’s Bootstrap-based visual theme and responsive navigation.
- Name the primary page `roles-and-templates.html` and add it to dashboard navigation.
- Keep the former filename as a redirect so existing links continue to work.
- Preserve role/phase assignments, document data, template content, search, small-set behavior, saved choices and multi-role selection.
## Consequences
- Bootstrap CDN availability is required for the shared styling and responsive menu, as with the rest of the dashboard.
- Existing local saved selections continue to use the `sdlc` storage key.
