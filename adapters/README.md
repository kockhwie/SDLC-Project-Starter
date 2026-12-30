# Platform adapters

The protocol and `AGENTS.md` are the vendor-independent core. Platform-specific files should be thin wrappers that point back to the core rather than copy its rules.

## Codex
Use the repository-root `AGENTS.md` as the primary project instruction file. Keep reusable workflows in `.agents/skills/` where supported by the installed Codex version. Verify skill discovery behaviour against the version in use.

## Antigravity
Use the shared `AGENTS.md` where supported by the current Antigravity agent. If workspace-specific rules or skill discovery require native configuration, add a small adapter under this directory that references `governance/PROJECT-PROTOCOL.md` and the shared skills. Do not maintain a second independent protocol.

## Visual Studio
The IDE is separate from the selected AI agent. Apply the shared instructions through the instruction mechanism supported by the actual assistant/agent in use. If using GitHub Copilot, configure repository instructions according to the current Visual Studio/Copilot documentation. If using another agent extension, follow that agent's own instruction discovery rules.

## Portability rule
If an agent does not automatically discover `AGENTS.md` or `.agents/skills/`, explicitly tell it to read the relevant files at the start of the task. Never assume all tools support identical conventions.
