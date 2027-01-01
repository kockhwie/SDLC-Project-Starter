# SDLC Project Starter

A lightweight, vendor-independent starter kit for AI-assisted software projects, with an offline **SDLC Field Guide** that shows each role its work, documents and approvals.

## Screenshots

![SDLC Field Guide: screenshot 1](docs/images/Screenshot-1.png)

![SDLC Field Guide: screenshot 2](docs/images/Screenshot-2.png)

## The Field Guide

Download `index.html` and open it in a browser. It is a single file, works offline, and needs no install or build step.

- **Pick your roles:** PM/PO, BA, UI/UX, Tech Lead, Developer, DBA, QA, DevOps or Client
- **See your work by phase:** inputs, tasks, documents, checks and approvals
- **Team map:** who leads and who supports in each phase
- **Document templates:** view them and download as Markdown
- **Search and terms:** find roles, phases, document names and industry terms
- **Small-project mode:** a shorter document set, on by default

Your choices are saved in your browser. Role assignments, document owners and templates are suggested defaults, so adjust them to suit your team.

## Phases and milestones

| Phase | Milestone | Approver |
|---|---|---|
| 1. Understand | M1: Go or no-go | Client |
| 2. Define | M2: Scope signed | Client |
| 3. Design | M3: Ready to build | Tech Lead |
| 4. Build | M4: Client acceptance (UAT) | Client |
| 5. Release | M5: Go-live | Client or named release owner |

## Use it as a project starter

1. Use this repository as a template, or copy its contents into the root of a new project.
2. Open the project root in your AI-enabled IDE or coding agent.
3. Ask: **"Start project kickoff. Read AGENTS.md and follow the project-kickoff skill."**
4. Answer the discovery questions, one at a time.
5. Review and approve material decisions before the AI proceeds.

## What's included

| Path | Purpose |
|---|---|
| `index.html` | The SDLC Field Guide |
| `AGENTS.md` | Core instructions for AI agents |
| `governance/PROJECT-PROTOCOL.md` | Lifecycle and decision rules |
| `docs/PROJECT-STATE.md` | Handover record between sessions or agents |
| `docs/decisions/` | Decision records and template |
| `.agents/skills/` | Kickoff, discovery and change impact workflows |
| `adapters/` | Notes for Codex, Antigravity and Visual Studio |

`docs/PROJECT-STATE.md` and `docs/decisions/` currently describe the Field Guide itself. Reset them when you start your own project.

## Keep it lightweight

Create a document only when it supports a decision, implementation, testing or handover. Stages may iterate. The human Project Manager keeps authority over scope, material technical decisions and release approval.

## License

[MIT](LICENSE)
