# edward-tufte-charts

[![Tests](https://github.com/BRichardy/edward-tufte-charts/actions/workflows/test.yml/badge.svg)](https://github.com/BRichardy/edward-tufte-charts/actions/workflows/test.yml)

An [Agent Skill](https://agentskills.io/specification) that teaches AI coding agents to design, critique, and refactor data visualizations using Edward Tufte's methodology from *The Visual Display of Quantitative Information* and *Envisioning Information*. Every chart is verified with bundled, zero-dependency TypeScript scripts that measure **Data-Ink Ratio**, **Lie Factor**, **chartjunk**, **typography**, and **WCAG contrast** directly on the SVG.

## Before / After

Same underlying data. Left: what agents and spreadsheet defaults produce. Right: what `edward-tufte-charts` produces and verifies before showing.

### 1. Clustered Rainbow Bars → Direct-Labeled Slopegraph

<table>
  <tr>
    <th width="50%">Before — Default AI / Spreadsheet Chart</th>
    <th width="50%">After — <code>edward-tufte-charts</code> Slopegraph</th>
  </tr>
  <tr>
    <td><img src="./skills/edward-tufte-charts/examples/quarterly-revenue/before.svg" alt="Before: clustered rainbow bar chart with heavy gridlines, box border, drop shadows, rotated labels, and floating legend" width="100%" /></td>
    <td><img src="./skills/edward-tufte-charts/examples/quarterly-revenue/after.svg" alt="After: Tufte slopegraph with direct labels, warm paper ground, neutral ink, and one crimson focal accent" width="100%" /></td>
  </tr>
</table>

| Metric (`compare-svg.ts`) | Before | After | Delta |
| --- | ---: | ---: | ---: |
| **Tufte Score** | 6/100 (F) | **100/100 (A)** | **+94** |
| **Data-Ink Ratio** | 40.0% | **98.3%** | **+58.3 pp** |
| **Errors / Warnings** | 2 / 8 | **0 / 0** | **-2 / -8** |
| **Saturated Hues** | 4 | **1** | **-3** |

---

### 2. Neon Spaghetti Lines → Small Multiples with Peer Ghost Curves

<table>
  <tr>
    <th width="50%">Before — 4-Color Spaghetti Line Chart</th>
    <th width="50%">After — Shared-Scale Small Multiples</th>
  </tr>
  <tr>
    <td><img src="./skills/edward-tufte-charts/examples/latency-comparison/before.svg" alt="Before: neon spaghetti line chart with crossing series, heavy grid, drop shadow, and floating legend" width="100%" /></td>
    <td><img src="./skills/edward-tufte-charts/examples/latency-comparison/after.svg" alt="After: 2x2 Tufte small multiples on a shared 0-360ms scale with faint peer curves and crimson Search callout" width="100%" /></td>
  </tr>
</table>

> **Audit delta:** Score `12/100 (F)` → **`100/100 (A)`** (`+88`) · Data-Ink Ratio `39.8%` → **`98.7%`** (`+58.9 pp`) · Saturated hues `4` → **`1`** · Errors/Warnings `2/7` → **`0/0`**

---

### 3. Truncated Axis (Lie Factor 3.51) → Honest Zero-Baseline Comparison

<table>
  <tr>
    <th width="50%">Before — Truncated 51.5% Baseline (Lie Factor 3.51)</th>
    <th width="50%">After — Zero-Baseline Direct-Labeled Bar (Lie Factor 1.00)</th>
  </tr>
  <tr>
    <td><img src="./skills/edward-tufte-charts/examples/ab-conversion/before.svg" alt="Before: misleading truncated-axis bar chart exaggerating a 2.4 percentage point lift into a 3.7x taller bar" width="100%" /></td>
    <td><img src="./skills/edward-tufte-charts/examples/ab-conversion/after.svg" alt="After: honest zero-baseline horizontal bar chart with direct values and exact +2.4 pp callout" width="100%" /></td>
  </tr>
</table>

> **Audit delta:** Score `0/100 (F)` → **`100/100 (A)`** (`+100`) · **Lie Factor `3.51` → `1.00` (Fixed)** · Data-Ink Ratio `30.3%` → **`92.7%`** (`+62.4 pp`) · Errors/Warnings `3/5` → **`0/0`**

---

## Install

Paste this prompt into your agent (Claude Code, Codex, Cursor, Gemini CLI, GitHub Copilot, OpenCode, or any agent supporting [Agent Skills](https://agentskills.io)):

```text
Install the edward-tufte-charts skill from https://github.com/BRichardy/edward-tufte-charts, refer to the repo's AGENTS.md for instructions.
```

<details>
<summary>Install with a CLI instead</summary>

| Agent | Command |
| --- | --- |
| Claude Code, Codex, Cursor, Gemini CLI, GitHub Copilot, OpenCode & 70+ more | `npx skills add BRichardy/edward-tufte-charts` |
| Claude Code (plugin) | `/plugin marketplace add BRichardy/edward-tufte-charts`, then `/plugin install edward-tufte-charts@edward-tufte-charts` |
| Gemini CLI | Copy `skills/edward-tufte-charts/` to `~/.gemini/skills/edward-tufte-charts/` |
| Manual copy | Copy `skills/edward-tufte-charts/` into `~/.claude/skills/`, `~/.agents/skills/`, `~/.cursor/skills/`, or `~/.copilot/skills/` |

</details>

## Three Modes

| Mode | When to use | What the agent does |
| --- | --- | --- |
| **Design** | You have CSV/JSON/numbers and need a new chart | Picks the right Tufte form (slopegraph, small multiples, range-frame scatter, horizontal dot/bar, sparkline), writes self-contained SVG, and verifies it with `audit-svg.ts`. |
| **Critique** | You have an existing SVG and want an honest review | Runs `audit-svg.ts`, scores Data-Ink Ratio, Lie Factor, chartjunk, labeling, and contrast, and gives numbered fixes without blindly redrawing. |
| **Refactor** | You want to clean up a cluttered or misleading chart | Preserves the exact dataset, strips chartjunk, fixes baseline distortion, replaces legends with direct labels, and verifies the improvement with `compare-svg.ts`. |

## Bundled CLI Auditors (Zero Runtime Dependencies)

The audit scripts use erasable TypeScript syntax and run directly on **Node 22.18+ / Node 24** with no `npm install` or build step — so they work out of the box when installed via `npx skills add`.

```bash
# Audit any SVG chart (Data-Ink Ratio, Lie Factor, chartjunk, typography, WCAG contrast)
node skills/edward-tufte-charts/scripts/audit-svg.ts chart.svg

# Machine-readable JSON or strict CI mode (fail on warnings too)
node skills/edward-tufte-charts/scripts/audit-svg.ts chart.svg --json
node skills/edward-tufte-charts/scripts/audit-svg.ts chart.svg --strict

# Audit a whole directory (recursive) or several files: summary table, or --json
node skills/edward-tufte-charts/scripts/audit-svg.ts skills/edward-tufte-charts/examples/
node skills/edward-tufte-charts/scripts/audit-svg.ts charts/a.svg charts/b.svg --strict

# Compare before.svg vs after.svg (Markdown delta table or --json)
node skills/edward-tufte-charts/scripts/compare-svg.ts before.svg after.svg
```

### What `audit-svg.ts` checks
- **Data-Ink Ratio:** Estimates data-bearing geometry ink vs. structural chrome (paper ground is not penalized as ink; box borders, tinted plot backgrounds, heavy grids, legends, and shadows are).
- **Lie Factor / Baseline Integrity:** Detects truncated bar-chart baselines automatically from bar heights and axis ticks (or `data-value` / `data-baseline` attributes) and flags Lie Factor `> 1.05`.
- **Chartjunk Inventory:** Enclosing 4-sided box borders, heavy gridlines, drop shadows/blur filters, gradient data fills, floating legend boxes, pie/donut slices, and rainbow palettes (`> 3` saturated hues).
- **Typography & Contrast:** Rotated labels, font size `< 10px`, missing `tabular-nums` on numeric labels, pairwise text bounding-box overlaps, and WCAG 2.1 contrast ratios against the canvas.

## Development

```bash
npm install
npm test
npm run typecheck
```

## Methodology & Credits

Built around the graphical principles of **Edward R. Tufte** in *The Visual Display of Quantitative Information* (1983, 2nd ed. 2001) and *Envisioning Information* (1990). This project is an independent open-source tool and is not affiliated with or endorsed by Edward Tufte.

## License

[MIT](./LICENSE) © 2026 BRichardy
