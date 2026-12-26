# FoldCheck CLI

Zero-dependency Node.js (18+) CLI that audits HTML files and live URLs across **13 simulated foldable phone profiles × 4 postures (52 CSS viewports)** — including Apple iPhone Duo, Samsung Galaxy Z Fold 7/8, Z Flip 7, Z TriFold, Huawei Mate XT, Pura X, Pixel 9 Pro Fold, OnePlus Open, and Surface Duo 2.

Want a visual 3D hinge simulator with side-by-side comparison? Try the free web app at **[foldcheck.com](https://foldcheck.com/)**.

## Quick Start

```bash
# Run directly from GitHub without global install (Node 18+)
npx --yes github:richduan999/foldcheck-cli ./dist/index.html

# Or clone locally
git clone https://github.com/richduan999/foldcheck-cli.git
node foldcheck-cli/bin/foldcheck.mjs ./dist/index.html --device iphone-duo --all-states

# Audit all 13 foldable devices (52 simulated viewports) and fail CI on high-severity issues
npx --yes github:richduan999/foldcheck-cli ./dist/index.html --all-devices --fail-on high

# Generate a copy-paste AI fix prompt for Cursor / Claude Code / Copilot
npx --yes github:richduan999/foldcheck-cli ./dist/index.html --all-states --ai > FOLDCHECK_FIX_PROMPT.md

# Generate a starter CSS repair sheet
npx --yes github:richduan999/foldcheck-cli ./dist/index.html --all-states --fix-css > foldcheck-patch.css
```

## What It Checks (12 Rules)

1. `viewport-meta` — missing viewport tag or zoom-locking (`user-scalable=no`, `maximum-scale=1`)
2. `horizontal-overflow` — estimated content width overflowing the simulated viewport
3. `fixed-width-elements` — rigid `width` / `min-width` exceeding the active pane
4. `unresponsive-media` — images, videos, iframes, or wide tables lacking fluid constraints
5. `touch-targets` — buttons, inputs, or nav links smaller than `44×44px`
6. `crease-obstruction` — centered modals or primary CTAs straddling the 50% (or 33%/66% tri-fold) fold crease
7. `sticky-occlusion` — fixed/sticky bars exceeding 22% of viewport height on short screens
8. `split-screen-cramping` — `flex-wrap: nowrap` or multi-column grids cramping `<= 420px` panes
9. `tiny-typography` — sub-12px readable labels
10. `viewport-fit-safe-area` — fixed edge bars missing `viewport-fit=cover` / `env(safe-area-inset-*)`
11. `hardcoded-100vh` — bare `100vh` without `100dvh` / `100svh` fallback
12. `csr-thin-shell` — flags client-rendered JS shells when static fetching sees an empty mount root

## Supported Devices (13 Profiles · 52 Simulated Postures)

| Device | CLI ID | Cover CSS | Unfolded Inner CSS | Split / Flex | Rotated 90° |
|---|---|---|---|---|---|
| Apple iPhone Duo | `iphone-duo` | `382×580` | `951×585` | `385×571` | `669×867` |
| Samsung Galaxy Z TriFold | `z-trifold` | `412×960` | `1080×792` | `537×792` | `792×1080` |
| Samsung Galaxy Z Fold 8 | `z-fold-8` | `436×689` | `924×698` | `459×698` | `698×924` |
| Samsung Galaxy Z Fold 7 | `z-fold-7` | `412×960` | `750×832` | `372×832` | `832×750` |
| Samsung Galaxy Z Fold 6 | `z-fold-6` | `344×882` | `690×829` | `342×829` | `829×690` |
| Samsung Galaxy Z Flip 7 | `z-flip-7` | `361×300` | `411×960` | `411×474` | `960×411` |
| Huawei Mate X8 | `mate-x8` | `412×889` | `851×881` | `423×881` | `881×851` |
| Huawei Mate X7 | `mate-x7` | `393×889` | `804×879` | `399×879` | `879×804` |
| Huawei Mate XT | `mate-xt` | `360×797` | `1137×797` | `565×797` | `797×1137` |
| Huawei Pura X | `pura-x` | `356×356` | `480×771` | `480×382` | `771×480` |
| Google Pixel 9 Pro Fold | `pixel-9-pro-fold` | `412×923` | `824×854` | `409×854` | `854×824` |
| OnePlus Open | `oneplus-open` | `403×899` | `818×882` | `406×882` | `882×818` |
| Microsoft Surface Duo 2 | `surface-duo-2` | `448×630` | `928×630` | `448×630` | `630×928` |

## Programmatic API

```js
import { auditHtml, DEVICES } from 'foldcheck';

const report = auditHtml('<meta name="viewport" content="width=device-width,initial-scale=1"><h1>Hello</h1>', 'iphone-duo', 'inner');
console.log(report.score, report.issues);
```

## Honest Simulation Limits

FoldCheck CLI evaluates **simulated CSS viewports** calculated from published hardware display specs and DPR. It is built for fast pre-merge checks and CI gating, and does **not** replace physical device testing for:
- Dynamic iOS Safari toolbar collapse/expansion physics
- Real virtual keyboard occlusion
- Hardware camera cutouts or physical hinge ergonomics
- Client-side JS layouts that only hydrate after browser execution (for hydrated SPAs, audit the rendered HTML or pair with Playwright using `foldable-device-specs`)

## Related Links

- Interactive 3D Simulator: https://foldcheck.com/
- Foldable Website Test Guide: https://foldcheck.com/foldable-website-test
- 12-Point Foldable QA Checklist: https://foldcheck.com/iphone-duo-website-checklist
- Samsung Galaxy Z Fold 8 Simulator: https://foldcheck.com/galaxy-z-fold-8-simulator
- Samsung Galaxy Z TriFold Simulator: https://foldcheck.com/galaxy-z-trifold-simulator
- Adaptive CSS SDK (`< 6 KB`): https://foldcheck.com/sdk
- CLI Documentation: https://foldcheck.com/cli

## License

MIT
