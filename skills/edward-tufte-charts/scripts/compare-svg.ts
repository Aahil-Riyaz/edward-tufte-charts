#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { auditSvg, type AuditReport } from "./lib/metrics.ts";

export interface ComparisonResult {
  before: AuditReport;
  after: AuditReport;
  delta: {
    score: number;
    dataInkRatio: number;
    errors: number;
    warnings: number;
    findings: number;
    saturatedHues: number;
  };
  improved: boolean;
}

export function compareSvgSources(
  beforeSource: string,
  afterSource: string,
  beforeLabel = "before.svg",
  afterLabel = "after.svg"
): ComparisonResult {
  const before = auditSvg(beforeSource, beforeLabel);
  const after = auditSvg(afterSource, afterLabel);

  const delta = {
    score: after.score - before.score,
    dataInkRatio: Number((after.dataInkRatio - before.dataInkRatio).toFixed(1)),
    errors: after.counts.errors - before.counts.errors,
    warnings: after.counts.warnings - before.counts.warnings,
    findings: after.findings.length - before.findings.length,
    saturatedHues: after.stats.saturatedHues - before.stats.saturatedHues,
  };

  const improved =
    delta.score > 0 &&
    delta.dataInkRatio > 0 &&
    after.counts.errors <= before.counts.errors;

  return { before, after, delta, improved };
}

function fmtSigned(n: number, suffix = ""): string {
  if (n > 0) return `+${n}${suffix}`;
  return `${n}${suffix}`;
}

export function formatComparisonMarkdown(result: ComparisonResult): string {
  const { before, after, delta } = result;
  const rows = [
    ["Metric", "Before", "After", "Delta"],
    ["---", "---:", "---:", "---:"],
    [
      "Tufte Score",
      `${before.score}/100 (${before.grade})`,
      `${after.score}/100 (${after.grade})`,
      fmtSigned(delta.score),
    ],
    [
      "Data-Ink Ratio",
      `${before.dataInkRatio}%`,
      `${after.dataInkRatio}%`,
      fmtSigned(delta.dataInkRatio, " pp"),
    ],
    [
      "Lie Factor",
      `${before.lieFactor.estimatedLieFactor ?? "n/a"}`,
      `${after.lieFactor.estimatedLieFactor ?? "n/a"}`,
      before.lieFactor.truncatedBaseline && !after.lieFactor.truncatedBaseline
        ? "Fixed"
        : "—",
    ],
    [
      "Errors",
      String(before.counts.errors),
      String(after.counts.errors),
      fmtSigned(delta.errors),
    ],
    [
      "Warnings",
      String(before.counts.warnings),
      String(after.counts.warnings),
      fmtSigned(delta.warnings),
    ],
    [
      "Saturated Hues",
      String(before.stats.saturatedHues),
      String(after.stats.saturatedHues),
      fmtSigned(delta.saturatedHues),
    ],
  ];

  return rows.map((r) => `| ${r.join(" | ")} |`).join("\n");
}

function main(): void {
  const args = process.argv.slice(2);
  let jsonMode = false;
  const positional: string[] = [];

  for (const arg of args) {
    if (arg === "--json") jsonMode = true;
    else if (arg === "--markdown") jsonMode = false;
    else if (arg === "-h" || arg === "--help") {
      console.log(
        "Usage: node compare-svg.ts <before.svg> <after.svg> [--markdown | --json]"
      );
      process.exit(0);
    } else {
      positional.push(arg);
    }
  }

  if (positional.length !== 2) {
    console.error(
      "Usage: node compare-svg.ts <before.svg> <after.svg> [--markdown | --json]"
    );
    process.exit(2);
  }

  const [beforePath, afterPath] = positional;
  const beforeSource = readFileSync(resolve(beforePath), "utf8");
  const afterSource = readFileSync(resolve(afterPath), "utf8");
  const result = compareSvgSources(beforeSource, afterSource, beforePath, afterPath);

  if (jsonMode) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log(formatComparisonMarkdown(result));
  }
}

const isMain =
  process.argv[1] !== undefined &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  main();
}
