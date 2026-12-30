# Skill: Change Impact Analysis

## Trigger
Use when a requested change may affect approved requirements, behaviour, data, design, architecture, tests, or delivery.

## Procedure
1. Restate the requested change and its reason.
2. Identify the current approved baseline and related decisions.
3. Assess relevant impacts: users and journeys, scope, business rules, data and migration, UX, security/privacy/compliance, architecture, APIs, tests, cost, schedule, operations, and documentation.
4. Separate direct impacts from uncertain or conditional impacts.
5. Offer practical options with trade-offs and a recommendation.
6. Obtain PM approval before material changes.
7. After approval, update affected artifacts and tests; implement in reviewable increments.
8. Update `docs/PROJECT-STATE.md` and decision records as appropriate.

## Do not
- silently expand scope;
- assume backward compatibility is always required;
- treat an existing schema or architecture as immutable;
- update unrelated documents just to make them look consistent.
