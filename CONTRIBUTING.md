# Contributing

Contributions are welcome — especially new chart-form examples, sharper SVG audit heuristics, and regression tests.

## Local setup

Requires Node.js 22.18+ (or Node 24 LTS). No runtime dependencies are used in `skills/edward-tufte-charts/scripts/`; devDependencies are only for TypeScript typechecking.

```bash
npm install
npm test
npm run typecheck
```

## Running the audit scripts directly

The bundled scripts use erasable TypeScript syntax so they run directly with Node without a build step:

```bash
node skills/edward-tufte-charts/scripts/audit-svg.ts skills/edward-tufte-charts/examples/quarterly-revenue/after.svg
node skills/edward-tufte-charts/scripts/compare-svg.ts \
  skills/edward-tufte-charts/examples/quarterly-revenue/before.svg \
  skills/edward-tufte-charts/examples/quarterly-revenue/after.svg
```

## Guidelines

- Keep `skills/edward-tufte-charts/scripts/` at **zero runtime dependencies** and strictly erasable TypeScript (`erasableSyntaxOnly: true`) so `npx skills add` users can run them out of the box.
- Every new rule in `lib/metrics.ts` should include unit tests in `tests/` and avoid false positives on valid Tufte-style charts.
- Every new Before/After example in `skills/edward-tufte-charts/examples/` must use the exact same underlying dataset in both SVGs and pass `tests/examples.test.ts`.
