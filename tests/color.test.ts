import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  contrastRatio,
  countDistinctSaturatedHues,
  isSaturatedColor,
  parseColor,
  type RgbColor,
} from "../skills/edward-tufte-charts/scripts/lib/color.ts";

describe("color utilities", () => {
  it("parses hex, rgb, hsl, and named colors", () => {
    assert.deepEqual(parseColor("#fff"), { r: 255, g: 255, b: 255, a: 1 });
    assert.deepEqual(parseColor("#1C1917"), { r: 28, g: 25, b: 23, a: 1 });
    assert.deepEqual(parseColor("rgb(185, 28, 28)"), { r: 185, g: 28, b: 28, a: 1 });
    assert.deepEqual(parseColor("black"), { r: 0, g: 0, b: 0, a: 1 });
    assert.equal(parseColor("none"), null);
    assert.equal(parseColor("url(#grad1)"), null);
  });

  it("computes accurate WCAG contrast ratios", () => {
    const black = parseColor("#000000")!;
    const white = parseColor("#FFFFFF")!;
    assert.equal(Math.round(contrastRatio(black, white)), 21);

    const ink = parseColor("#1C1917")!;
    const paper = parseColor("#FCFBF8")!;
    assert.ok(contrastRatio(ink, paper) > 15);

    const lightGray = parseColor("#9CA3AF")!;
    assert.ok(contrastRatio(lightGray, white) < 3.0);
  });

  it("identifies saturated hues and clusters nearby shades", () => {
    const neutral = parseColor("#57534E")!;
    const crimson = parseColor("#B91C1C")!;
    const brightRed = parseColor("#DC2626")!;
    const blue = parseColor("#2563EB")!;
    const green = parseColor("#10B981")!;
    const orange = parseColor("#F97316")!;

    assert.equal(isSaturatedColor(neutral), false);
    assert.equal(isSaturatedColor(crimson), true);

    const colors: RgbColor[] = [neutral, crimson, brightRed, blue, green, orange];
    // crimson and brightRed are the same hue family -> 4 distinct saturated hues
    assert.equal(countDistinctSaturatedHues(colors), 4);
  });
});
