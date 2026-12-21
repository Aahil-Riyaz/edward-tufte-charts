# Critique Rubric & Self-Check

When critiquing an existing chart — or self-auditing one you just generated — evaluate these five dimensions in order:

## 1. Graphical Integrity (Lie Factor)
- Do bar/area encodings start at zero?
- Is the Lie Factor within `0.95–1.05`?
- Are units, time span, and scale clear and consistent across panels?

## 2. Data-Ink Ratio
- What percentage of ink actually encodes data? (Target: `>= 75%`.)
- What can be erased without losing information? (Box borders, heavy grids, redundant tick marks, decorative icons, background fills.)

## 3. Chartjunk Inventory
- Any drop shadows, blur filters, 3D bevels, or glossy gradients?
- Any pie/donut slices that would read faster as a sorted dot plot or horizontal bar?
- More than 3 saturated hues competing for attention?

## 4. Direct Labeling & Legend Debt
- Is there a floating legend box forcing eye-ping-pong?
- Are series and key values labeled directly at the data?
- Does the chart form fit the comparison (e.g. small multiples instead of spaghetti lines)?

## 5. Typography, Spacing & Contrast
- Are all labels horizontal and `>= 10px`?
- Are numbers set with `font-variant-numeric: tabular-nums`?
- Zero overlapping text labels?
- Does every text element pass WCAG AA contrast (`>= 4.5:1` normal, `>= 3.0:1` large)?

## Output Format for Critique Mode

When the user asks for a critique (not a redraw):
1. Run `audit-svg.ts` and quote the real Score, Grade, Data-Ink Ratio, Lie Factor, and finding counts.
2. Walk through the five dimensions briefly, referencing exact elements/values from the SVG.
3. End with a prioritized, numbered list of concrete fixes (highest impact first).
4. Stop there — wait for the user to ask before rewriting the SVG.
