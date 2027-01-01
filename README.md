# SDLC Project Starter

A lightweight, vendor-independent starter kit for AI-assisted software projects, with a multi-page **Software Project Delivery Guide** that helps a team choose a work rhythm, cover the lifecycle and see each role's work.

## Screenshots

![Software Project Delivery Guide: screenshot 1](docs/images/Screenshot-1.png)

![Software Project Delivery Guide: screenshot 2](docs/images/Screenshot-2.png)

## The guide

Clone or download the whole repository and open `index.html` in a browser. No install or build step is needed. Keep the folder structure, because the pages share files in `assets/`.

An internet connection is needed to load Bootstrap from jsDelivr.

| Page | What it covers |
|---|---|
| `index.html` | Overview |
| `approach.html` | Questions that suggest a starting approach, with reasons and tradeoffs |
| `phases.html` | The five phases |
| `documents.html` | The small-project document set |
| `roles-and-templates.html` | Tasks by role and phase, team map, Markdown templates, search and terms |
| `discussions.html` | Decisions, arguments and open questions |
| `releases.html` | Release notes |

Small-project mode is on by default, and your role choices are saved in your browser. The approach suggestions, role assignments, document owners and templates are starting points, so adjust them to suit your team.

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
| `*.html`, `assets/` | The Software Project Delivery Guide |
| `AGENTS.md` | Core instructions for AI agents |
| `governance/PROJECT-PROTOCOL.md` | Lifecycle and decision rules |
| `docs/PROJECT-STATE.md` | Handover record between sessions or agents |
| `docs/decisions/` | Decision records and template |
| `.agents/skills/` | Kickoff, discovery and change impact workflows |
| `adapters/` | Notes for Codex, Antigravity and Visual Studio |

`docs/PROJECT-STATE.md` and `docs/decisions/` currently describe the guide itself. Reset them when you start your own project.

## Keep it lightweight

Create a document only when it supports a decision, implementation, testing or handover. Phases may repeat. The human Project Manager keeps authority over scope, material technical decisions and release approval.

## License

[MIT](LICENSE)
