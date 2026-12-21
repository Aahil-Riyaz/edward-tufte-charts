import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { auditSvg } from "../skills/edward-tufte-charts/scripts/audit-svg.ts";

describe("auditSvg", () => {
  it("passes a clean Tufte-style direct-labeled SVG", () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300">
      <style>
        .val { font-size: 12px; fill: #1C1917; font-variant-numeric: tabular-nums; }
      </style>
      <rect width="600" height="300" fill="#FCFBF8"/>
      <text x="32" y="34" font-size="18" font-weight="bold" fill="#1C1917">Clean Slope</text>
      <g class="slope" data-role="data">
        <line x1="150" y1="200" x2="450" y2="110" stroke="#B91C1C" stroke-width="2.4"/>
        <circle cx="150" cy="200" r="3.5" fill="#B91C1C"/>
        <circle cx="450" cy="110" r="3.5" fill="#B91C1C"/>
        <text x="138" y="204" text-anchor="end" class="val">42%</text>
        <text x="462" y="114" text-anchor="start" class="val">78%</text>
      </g>
    </svg>`;

    const report = auditSvg(svg, "clean.svg");
    assert.equal(report.passed, true);
    assert.equal(report.counts.errors, 0);
    assert.ok(report.score >= 90);
    assert.ok(report.dataInkRatio >= 90);
  });

  it("detects truncated baselines (Lie Factor > 1.05) without metadata", () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 300">
      <rect width="500" height="300" fill="#FFFFFF"/>
      <text x="50" y="60" text-anchor="end" font-size="11" fill="#111111">60%</text>
      <text x="50" y="260" text-anchor="end" font-size="11" fill="#111111">50%</text>
      <rect x="120" y="220" width="60" height="40" fill="#2563EB"/>
      <rect x="240" y="140" width="60" height="120" fill="#059669"/>
    </svg>`;

    const report = auditSvg(svg, "truncated.svg");
    assert.equal(report.lieFactor.truncatedBaseline, true);
    assert.ok((report.lieFactor.estimatedLieFactor ?? 0) > 2.5);
    assert.ok(report.findings.some((f) => f.code === "truncated-baseline"));
    assert.equal(report.passed, false);
  });

  it("detects chartjunk: drop shadows, pie slices, text overlap, and rotated labels", () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 300">
      <defs>
        <filter id="sh"><feDropShadow dx="2" dy="2" stdDeviation="2"/></filter>
      </defs>
      <rect width="500" height="300" fill="#FFFFFF"/>
      <g filter="url(#sh)">
        <path d="M250,150 L250,50 A100,100 0 0,1 350,150 Z" fill="#EF4444"/>
        <path d="M250,150 L350,150 A100,100 0 0,1 150,150 Z" fill="#3B82F6"/>
      </g>
      <text x="100" y="280" font-size="11" fill="#111111" transform="rotate(-45 100 280)">Label A</text>
      <text x="180" y="280" font-size="11" fill="#111111" transform="rotate(-45 180 280)">Label B</text>
      <text x="50" y="40" font-size="12" fill="#111111">Overlapping Text One</text>
      <text x="55" y="41" font-size="12" fill="#111111">Overlapping Text Two</text>
    </svg>`;

    const report = auditSvg(svg, "junk.svg");
    const codes = new Set(report.findings.map((f) => f.code));
    assert.ok(codes.has("drop-shadow"));
    assert.ok(codes.has("pie-or-donut"));
    assert.ok(codes.has("rotated-text"));
    assert.ok(codes.has("text-overlap"));
  });
});
