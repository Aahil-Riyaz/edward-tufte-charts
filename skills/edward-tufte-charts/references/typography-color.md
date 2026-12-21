# Typography, Direct Labeling, and Color

## Paper-and-Ink Palette

Treat the chart like a well-printed editorial page, not a neon dashboard.

| Role | Hex | Usage |
| --- | --- | --- |
| **Paper ground** | `#FCFBF8` or `#FFFFFF` | Canvas background (never dark gray boxes around the plot) |
| **Primary ink** | `#1C1917` | Title, focal values, primary data marks |
| **Secondary ink** | `#57534E` | Subtitle, axis labels, category labels (7.3:1 contrast on `#FCFBF8`) |
| **Muted context** | `#A8A29E` | Non-focal comparison lines, secondary dots |
| **Hairline chrome** | `#E7E5E4` / `#D6D3D1` | Range-frame spines, panel dividers, ghost reference lines |
| **Focal accent (pick ONE)** | `#B91C1C` (editorial crimson) or `#1D4ED8` (cobalt) or `#0F766E` (deep teal) | Highlighted series, positive/negative callout, key takeaway |

### Color discipline
- **Maximum 3 saturated hues** in any chart; ideally **1 focal accent + neutral grays**.
- Never assign rainbow hues to categories that already have spatial separation (bars, panels, slopegraph rows).
- Ensure all text achieves **>= 4.5:1 WCAG AA contrast** against the ground (`>= 3.0:1` for headings >= 18px).

## Typography

- **Font stack:** Clean system serif for editorial titles (`Georgia, 'Times New Roman', serif`) paired with crisp sans-serif for labels and numbers (`-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif`), or clean sans-serif throughout.
- **Sizes:**
  - Title: `16–18px`, bold/semibold
  - Subtitle / takeaway: `11.5–13px`, secondary ink
  - Direct data labels & values: `11–12.5px`
  - Axis ticks & source note: `10–11px` (never `< 10px`)
- **Tabular numerals:** Always apply `font-variant-numeric: tabular-nums` on numeric labels, axis ticks, and table-aligned values so digits align vertically.
- **Horizontal only:** Never rotate X-axis labels at 45° or 90°. If category names are long, flip to a horizontal layout.

## Direct Labeling Rules

1. **Line charts / small multiples:** Place the series name and final value right at the right-hand endpoint of the line (`dx="6"`). If two endpoints sit within `14px` vertically, nudge them apart cleanly.
2. **Slopegraphs:** Left column shows `Label  Value` (right-aligned to the left anchor); right column shows `Value  Label` (or `Value  (Δ)`) left-aligned to the right anchor.
3. **Bars / dot plots:** Place the exact numeric value directly at the bar tip or dot, so the reader never has to trace back to a distant axis grid.
4. **Title as takeaway:** Use the title for the subject and the subtitle for the key insight + unit + time span (e.g., *"P95 API Latency by Service — Milliseconds, Jan–Jun 2026 (shared 0–400 ms scale)"*).
