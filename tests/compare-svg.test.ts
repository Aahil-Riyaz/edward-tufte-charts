import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  compareSvgSources,
  formatComparisonMarkdown,
} from "../skills/edward-tufte-charts/scripts/compare-svg.ts";

describe("compareSvgSources", () => {
  it("computes positive score and data-ink deltas and formats Markdown table", () => {
    const before = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 300">
      <defs><filter id="s"><feDropShadow dx="2" dy="2" stdDeviation="2"/></filter></defs>
      <rect width="500" height="300" fill="#FFFFFF"/>
      <rect x="60" y="40" width="320" height="200" fill="#F3F4F6" stroke="#374151" stroke-width="2"/>
      <g class="legend"><rect x="390" y="60" width="90" height="60" fill="#FFFFFF" stroke="#6B7280"/><text x="400" y="85" font-size="10" fill="#374151">Series A</text></g>
      <line x1="80" y1="200" x2="340" y2="100" stroke="#2563EB" stroke-width="3" filter="url(#s)"/>
    </svg>`;

    const after = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 300">
      <rect width="500" height="300" fill="#FCFBF8"/>
      <g class="series" data-role="data">
        <line x1="80" y1="200" x2="380" y2="100" stroke="#B91C1C" stroke-width="2.2"/>
        <text x="390" y="104" font-size="12" fill="#1C1917">Series A</text>
      </g>
    </svg>`;

    const cmp = compareSvgSources(before, after);
    assert.equal(cmp.improved, true);
    assert.ok(cmp.delta.score > 20);
    assert.ok(cmp.delta.dataInkRatio > 20);

    const md = formatComparisonMarkdown(cmp);
    assert.ok(md.includes("| Tufte Score |"));
    assert.ok(md.includes("| Data-Ink Ratio |"));
  });
});
