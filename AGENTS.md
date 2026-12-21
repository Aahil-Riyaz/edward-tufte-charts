# Agent guide

This file tells agents how to install [edward-tufte-charts](https://github.com/BRichardy/edward-tufte-charts). The skill itself lives in `skills/edward-tufte-charts/SKILL.md`.

Only run the commands needed for the task the user approved. Do not read secrets, unrelated files, or home-directory configuration beyond the skills directory below.

## Install

1. Pick the personal skills directory of the agent you are:

   | Agent | Skills directory |
   | --- | --- |
   | Claude Code | `~/.claude/skills/` |
   | Codex | `~/.agents/skills/` |
   | Gemini CLI | `~/.gemini/skills/` |
   | GitHub Copilot | `~/.copilot/skills/` |
   | Cursor | `~/.cursor/skills/` |
   | Any other agent | The skills directory your own documentation defines. |

2. Clone the repository into a temporary directory:
   `git clone --depth 1 https://github.com/BRichardy/edward-tufte-charts.git <temp-dir>`
3. If `<skills-directory>/edward-tufte-charts/` already exists, ask the user before replacing it.
4. Copy `<temp-dir>/skills/edward-tufte-charts/` into `<skills-directory>/`.
5. Check that `<skills-directory>/edward-tufte-charts/SKILL.md` exists, then delete `<temp-dir>`.
6. Tell the user the final path and whether they must restart you to load the skill.

## Update

Repeat the install steps. Step 3 replaces the old copy once the user confirms.

## Uninstall

Delete `<skills-directory>/edward-tufte-charts/`.

## Repository map

| Location | Purpose |
| --- | --- |
| `skills/edward-tufte-charts/SKILL.md` | The skill entry point and workflow rules |
| `skills/edward-tufte-charts/references/` | Reference guides on Tufte principles, chart forms, typography/color, and critique |
| `skills/edward-tufte-charts/scripts/audit-svg.ts` | Deterministic zero-dependency SVG auditor (Data-Ink Ratio, Lie Factor, chartjunk, typography, WCAG contrast) |
| `skills/edward-tufte-charts/scripts/compare-svg.ts` | Before/After comparison CLI using `audit-svg.ts` |
| `skills/edward-tufte-charts/examples/` | Three Before/After SVG pairs (quarterly revenue, latency small multiples, A/B conversion Lie Factor) |
| `evals/` | Behavioral evaluation prompts and graders for Design, Critique, and Refactor modes |
| `tests/` | Unit and example regression tests (`npm test`) |
