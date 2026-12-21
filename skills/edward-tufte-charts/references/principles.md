# Tufte's Core Principles

Adapted from Edward R. Tufte, *The Visual Display of Quantitative Information* (1983, 2nd ed. 2001) and *Envisioning Information* (1990).

## 1. Data-Ink Ratio

> "Above all else show the data."

```
Data-Ink Ratio = (data-ink) / (total ink used to print the graphic)
```

- **Data-ink** is the non-erasable core of a graphic: the lines, dots, bars, direct labels, and reference values that would lose information if removed.
- **Non-data ink** is chrome: enclosing box borders, heavy gridlines, redundant tick marks, drop shadows, glossy gradients, decorative icons, and floating legend boxes.
- **Rule of thumb:** Erase non-data ink within reason, then erase redundant data-ink (e.g. a bar already encodes height — you don't also need a heavy top border, a drop shadow, and a duplicate gridline right next to it). Target **>= 75%** data-ink ratio on finished charts.

## 2. Graphical Integrity & The Lie Factor

```
Lie Factor = (size of effect shown in graphic) / (size of effect in data)
```

- A Lie Factor between **0.95 and 1.05** is honest. Anything above **1.05** exaggerates; anything below **0.95** understates.
- **Most common violation:** Truncating the baseline of a bar chart (e.g., starting the Y-axis at 50% for values of 52.1% and 54.8%). The real increase is 1.05x (+5.2% relative), while the bars look 2.3x taller (Lie Factor > 2.2).
- **Fix:** Always anchor bar length and area encodings at zero. If the baseline is far from the data range and small deltas are the story, switch to a **slopegraph** or **dot plot**, which encode value by position rather than area/length from zero.
- **Other integrity rules:** Never use 2D area or 3D volume to encode a 1D quantity; always state units, time period, and sample size/source clearly.

## 3. Chartjunk

Chartjunk is visual decoration that adds ink without adding information:

1. **Unintended optical art (moiré):** Hatching, cross-hatching, vibrating stripes.
2. **The Grid:** Heavy dark grids that trap the data behind a prison fence. If reference lines are needed, make them whisper-quiet hairlines (`0.5–0.75px`, low-contrast warm gray) or use white-on-bar subtle gaps.
3. **The Duck:** Self-promoting graphic decoration — 3D bevels, drop shadows, glossy gradients, novelty pictograms.
4. **Legend Debt:** Floating legend boxes that force the reader's eyes to bounce back and forth between key and data. Replace with direct labels.

## 4. Micro/Macro Readings

High-resolution graphics reward both a 2-second glance (**macro** trend, outlier, comparison) and a 20-second inspection (**micro** exact figures, individual categories, deltas).

- Combine clean overall shape (macro) with direct numeric values and subtle annotations (micro).
- Avoid hiding numbers behind hover-only tooltips in static SVGs — put the critical numbers directly on the graphic in crisp tabular numerals.

## 5. Layering and Separation

Visual hierarchy comes from weight, value, and restraint — not loud colors:

- **Layer 1 (Ground):** Warm paper (`#FCFBF8`) or pure white (`#FFFFFF`).
- **Layer 2 (Reference chrome):** Hairline axes or faint reference curves (`#E7E5E4` / `#D6D3D1`).
- **Layer 3 (Context data):** Muted neutral ink (`#78716C` / `#A8A29E`).
- **Layer 4 (Focal data & annotations):** Dark ink (`#1C1917`) and one restrained semantic accent (`#B91C1C` or `#1D4ED8`).
