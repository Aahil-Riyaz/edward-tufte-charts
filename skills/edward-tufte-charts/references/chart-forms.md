# Choosing the Right Tufte Chart Form

Pick the form that matches the analytical comparison — never default to a pie chart or a multi-color clustered bar chart.

| Data & Question | Recommended Form | Why Tufte Prefers It |
| --- | --- | --- |
| **Before vs. After** or **2 time points** across 3–12 items | **Slopegraph** | Encodes both exact values (left/right) and rate of change (slope) with zero legend and minimal ink. Handles non-zero ranges honestly without bar distortion. |
| **3–8 series over time** (would become a "spaghetti" chart) | **Small Multiples** | Repeats the same clean coordinate frame on a shared Y-scale. Eliminates overlapping lines and color overload; optionally show faint ghost lines of the other series behind each panel for instant comparison. |
| **Ranked categories** (5–20 items, single metric) | **Horizontal Dot Plot** or **Minimalist Horizontal Bar** | Horizontal labels never need rotation; values sort naturally from top to bottom; direct value labels sit right next to the dot/bar end. |
| **Two continuous variables** (correlation / outliers) | **Range-Frame Scatter Plot** | Replaces full axes with lines that span only `min` to `max` of the data — turning the axis itself into a data-bearing summary. |
| **Magnitude comparison from zero** (2–6 categories) | **Zero-Baseline Direct-Labeled Bar** | Honest area/length encoding (Lie Factor = 1.0) with direct value callouts and no enclosing box or heavy grid. |
| **High-density inline trend** inside a table or prose | **Sparkline** | Word-sized graphic (no axes, no chrome) with a single end dot and final value. |

## Forms to Avoid

- **Pie and donut charts:** Humans judge angles and arc areas poorly. Tufte famously wrote: *"A table is nearly always better than a dumb pie chart."* Use a sorted horizontal bar or dot plot instead.
- **3D charts & perspective bars:** Distort perceived height and add pure chartjunk.
- **Dual Y-axis line charts:** Arbitrary scale pairing invites spurious correlations. Use stacked small multiples instead.
- **Spaghetti line charts (> 3 crossing lines):** Split into small multiples on a shared scale, or mute all context series to light gray and highlight only 1 focal series.
