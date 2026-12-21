#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { auditSvg, type AuditReport } from "./lib/metrics.ts";

export { auditSvg, type AuditReport };

export function formatReportText(report: AuditReport): string {
  const lines: string[] = [];
  const status = report.passed ? "PASS" : "FAIL";
  lines.push(`Tufte SVG Audit — ${report.file}`);
  lines.push(
    `Score: ${report.score}/100 (Grade ${report.grade}) [${status}]`
  );
  lines.push(
    `Data-Ink Ratio: ${report.dataInkRatio}% (data=${report.dataInkUnits}, non-data=${report.nonDataInkUnits})`
  );
  lines.push(
    `Lie Factor: ${report.lieFactor.estimatedLieFactor ?? "n/a"} — ${report.lieFactor.details}`
  );
  lines.push(
    `Stats: ${report.stats.elements} elements, ${report.stats.textElements} text, ${report.stats.saturatedHues} saturated hues, min contrast ${report.stats.minTextContrast ?? "n/a"}:1`
  );

  if (report.findings.length === 0) {
    lines.push("Findings: none (clean Tufte-compliant chart)");
  } else {
    lines.push(
      `Findings: ${report.counts.errors} error(s), ${report.counts.warnings} warning(s), ${report.counts.info} info`
    );
    for (const f of report.findings) {
      const tag = f.severity.toUpperCase().padEnd(5);
      lines.push(`  [${tag}] ${f.code}: ${f.message}`);
      lines.push(`          -> ${f.suggestion}`);
    }
  }
  return lines.join("\n");
}

function main(): void {
  const args = process.argv.slice(2);
  let jsonMode = false;
  let strictMode = false;
  const files: string[] = [];

  for (const arg of args) {
    if (arg === "--json") jsonMode = true;
    else if (arg === "--strict") strictMode = true;
    else if (arg === "-h" || arg === "--help") {
      console.log(
        "Usage: node audit-svg.ts <file.svg> [--json] [--strict]"
      );
      process.exit(0);
    } else {
      files.push(arg);
    }
  }

  if (files.length === 0) {
    console.error("Usage: node audit-svg.ts <file.svg> [--json] [--strict]");
    process.exit(2);
  }

  const reports = files.map((file) => {
    const abs = resolve(file);
    const source = readFileSync(abs, "utf8");
    return auditSvg(source, file);
  });

  if (jsonMode) {
    console.log(JSON.stringify(reports.length === 1 ? reports[0] : reports, null, 2));
  } else {
    console.log(reports.map(formatReportText).join("\n\n"));
  }

  const failed = reports.some((r) =>
    strictMode
      ? r.counts.errors > 0 || r.counts.warnings > 0 || !r.passed
      : !r.passed
  );
  if (failed) {
    process.exit(1);
  }
}

const isMain =
  process.argv[1] !== undefined &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  main();
}
