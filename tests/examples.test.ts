import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it } from "node:test";
import { compareSvgSources } from "../skills/edward-tufte-charts/scripts/compare-svg.ts";

const EXAMPLES = [
  "quarterly-revenue",
  "latency-comparison",
  "ab-conversion",
] as const;

describe("bundled before/after examples", () => {
  for (const name of EXAMPLES) {
    it(`${name}: after.svg strictly improves score, data-ink ratio, and passes with 0 errors`, () => {
      const base = resolve("skills/edward-tufte-charts/examples", name);
      const beforeSrc = readFileSync(resolve(base, "before.svg"), "utf8");
      const afterSrc = readFileSync(resolve(base, "after.svg"), "utf8");

      const result = compareSvgSources(
        beforeSrc,
        afterSrc,
        `${name}/before.svg`,
        `${name}/after.svg`
      );

      assert.equal(result.before.passed, false, `${name}/before.svg should fail audit`);
      assert.equal(result.after.passed, true, `${name}/after.svg should pass audit`);
      assert.equal(result.after.counts.errors, 0, `${name}/after.svg should have 0 errors`);
      assert.equal(result.after.counts.warnings, 0, `${name}/after.svg should have 0 warnings`);
      assert.equal(result.improved, true, `${name} should strictly improve`);
      assert.ok(result.delta.score >= 50, `${name} score gain should be >= 50`);
      assert.ok(result.delta.dataInkRatio >= 30, `${name} data-ink gain should be >= 30 pp`);

      if (name === "ab-conversion") {
        assert.equal(result.before.lieFactor.truncatedBaseline, true);
        assert.ok((result.before.lieFactor.estimatedLieFactor ?? 0) > 3.0);
        assert.equal(result.after.lieFactor.truncatedBaseline, false);
        assert.equal(result.after.lieFactor.estimatedLieFactor, 1);
      }
    });
  }
});
