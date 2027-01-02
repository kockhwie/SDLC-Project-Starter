# Universal Project Protocol

**Owner:** Project Manager. The dashboard explains this protocol; the protocol remains the source for lifecycle milestones and approval rules.

## Principles
1. Understand the problem before choosing a solution.
2. The PM owns product direction and material decisions.
3. Separate facts, assumptions, unknowns, proposals and approved decisions.
4. Create documents only when they support a decision, delivery, testing or handover.
5. Consider security, privacy, accessibility, cost and operations from the start.
6. Iterate. Build small, testable increments. Scope changes after M2 need a Change Request, approved by the client before the work starts.
7. Keep project state portable.

## Phases and milestones
| Phase | Ends with | Evidence | Approver |
|---|---|---|---|
| 1. Understand | M1: Go or no-go | Problem, goal, budget range, risks | Client |
| 2. Define | M2: Scope signed | SOW, SRS (Software Requirements Specification) / FSD (Functional Specification Document) with acceptance criteria | Client |
| 3. Design | M3: Ready to build | Screens, architecture decisions, data design | Tech Lead |
| 4. Build | M4: Client acceptance | Test results, open defects, UAT results | Client |
| 5. Release | M5: Go-live | Rollback and restore tested, support named | Client or named release owner |

Never claim a milestone is approved without the approver's decision. Record combined or skipped milestones.

## Documents
Small project set: Project Charter, SOW, SRS (Software Requirements Specification) / FSD (Functional Specification Document) (business needs, rules, out of scope, acceptance criteria), HLD (including interfaces and module logic), Wireframes, ADR, ERD, Test Cases, UAT Sign-off, Change Request, Runbook. Also keep `docs/PROJECT-STATE.md`. Add others only when risk or the client requires them. Owners shown in the guide are suggestions.

## AI autonomy
AI may read, research, draft, test and do reversible work within approved scope. A person approves scope, behaviour, business rules, significant technology choices, data collection or retention, material security, legal or cost trade-offs, milestones and releases. AI presents a recommendation with alternatives and risks, and reports only tests it ran.

## Conflicts
Law and safety override product preference. Flag conflicting documents and ask; do not choose silently.
