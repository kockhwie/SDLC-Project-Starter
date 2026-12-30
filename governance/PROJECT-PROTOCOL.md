# Universal Project Protocol

**Status:** Baseline proposal  
**Owner:** Project Manager  
**Purpose:** Give human-led, AI-assisted software projects a consistent but lightweight way to move from idea to reliable delivery.

## Core principles

1. Understand the problem before choosing a solution.
2. The PM owns product direction and material decisions.
3. Separate confirmed facts, assumptions, unknowns, proposals, and approved decisions.
4. Create artifacts only when they support a decision, execution, validation, or handover.
5. Treat security, privacy, compliance, accessibility, quality, cost, and operations as concerns from the beginning—not final-stage paperwork.
6. Iterate. The lifecycle is a guide, not a waterfall.
7. Prefer small, testable increments over large speculative implementations.
8. Keep project state portable so another agent or IDE can continue.

## Lifecycle

Use only the stages relevant to the project. Combine or revisit stages when appropriate.

| Stage | Purpose | Typical output (only if useful) |
|---|---|---|
| 1. Kickoff | Understand the idea, desired outcomes, stakeholders, constraints, and existing assets. | Project brief; initial project state |
| 2. Discovery | Understand users, problems, context, alternatives, risks, and success measures. | Discovery notes; assumptions and open questions |
| 3. Definition | Agree on goals, scope, priorities, requirements, journeys, and acceptance criteria. | Product requirements; scope; user journeys |
| 4. Domain & constraints | Clarify concepts, business rules, data needs, and security/privacy/compliance constraints. | Domain model; business rules; data requirements |
| 5. Experience design | Design information structure, user flows, screens, interaction states, and prototypes. | User flows; wireframes; prototype |
| 6. Validation | Check that the proposed product and rules solve the intended problem. | Review findings; test scenarios; approval |
| 7. Engineering design | Choose architecture, technologies, interfaces, persistence, deployment, and implementation approach. | Architecture; API/data contracts; ADRs |
| 8. Implementation | Build and test approved capabilities in small increments. | Working software; automated tests |
| 9. Release & operate | Verify readiness, deploy, monitor, support, and recover. | Release checklist; operational notes |
| 10. Evolve | Learn from feedback and maintain the product. | Prioritised changes; updated decisions |

### Do not force a fixed order

- Domain modelling and UX design may inform each other.
- Test strategy can begin during discovery; detailed tests evolve with requirements and design.
- Architecture may be explored early when a constraint demands it, but do not prematurely commit to it.
- A small script may not need formal UX or architecture documents.
- A regulated or safety-critical system may need stronger traceability and independent review.

## Approval gates

A gate is a review point, not a paperwork requirement. The PM may combine gates for small projects.

- **G0 — Understanding:** Is the problem and intended outcome sufficiently clear to continue discovery?
- **G1 — Discovery:** Are the users, problem, constraints, assumptions, and success measures understood well enough?
- **G2 — Product definition:** Are scope, priorities, journeys, and acceptance criteria approved?
- **G3 — Domain and constraints:** Are critical business rules, data needs, and material risks understood?
- **G4 — Experience:** Is the intended user experience sufficiently validated for the project?
- **G5 — Engineering direction:** Is the proposed technical approach acceptable before major implementation commitments?
- **G6 — Increment acceptance:** Does the delivered increment meet its agreed acceptance criteria?
- **G7 — Release:** Is the product ready and explicitly approved for release?

Do not claim a gate is approved unless the PM has approved it. Record skipped or combined gates briefly.

## AI autonomy

### AI may proceed without approval for
- reading and summarising project materials;
- asking discovery questions;
- research and analysis;
- drafting options and recommendations;
- routine, reversible implementation within approved scope;
- writing and running appropriate tests;
- maintaining project records to reflect approved facts and completed work.

### PM approval is required for
- material scope or product behaviour changes;
- business-rule decisions;
- significant architecture or technology commitments;
- material changes to data collection, retention, access, or identity;
- consequential security, privacy, legal, regulatory, safety, cost, or operational trade-offs;
- approval gates and production release.

The AI should present a recommendation, rationale, alternatives, impact, and any unresolved risk—not merely ask "what should I do?"

## Documentation policy

Create the smallest useful set of artifacts. Typical records may include:

- `docs/PROJECT-STATE.md` — always maintain once the project begins.
- `docs/decisions/` — important decisions and their rationale.
- Project brief / discovery notes — when the idea or context needs a durable summary.
- Requirements / journeys / acceptance criteria — when scope and behaviour need agreement.
- Domain rules / data requirements — when the product has meaningful business logic or data risks.
- UX flows / wireframes — when interaction design matters.
- Architecture / API / schema documents — when engineering decisions need to be shared or reviewed.
- Test and release records — proportional to project risk.

Do not create all of these at kickoff. Avoid duplicating the same information in multiple files.

## Change management

When a requested change may affect approved work:
1. Identify the requested change and its reason.
2. Check impact on scope, users, journeys, business rules, data, UX, security/privacy/compliance, architecture, tests, delivery, and operations as relevant.
3. Explain trade-offs and recommend a path.
4. Seek PM approval for material changes.
5. Update affected artifacts, tests, and implementation.
6. Update `docs/PROJECT-STATE.md`.

## Conflict handling and precedence

Applicable law and mandatory safety/security constraints cannot be overridden by product preference. Approved product requirements define intended behaviour; approved domain rules define correct behaviour; approved UX defines intended interactions; technical design explains implementation.

If approved artifacts conflict, identify the conflict, affected decisions, and consequences. Do not silently resolve it. Ask the PM when a material decision is needed.

## Project state handover

`docs/PROJECT-STATE.md` is the concise handover point between sessions, agents, and IDEs. Keep it factual and current. Link to detailed artifacts rather than copying them.

## Definition of success

The team builds the right product, with agreed behaviour and acceptable risk, through transparent decisions and validated increments—not by producing the most documents or code the fastest.
