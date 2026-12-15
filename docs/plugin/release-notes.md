# Release Notes

## Unreleased

### Added

- Responsive utility coverage: editor option lists are filtered against the theme's generated breakpoints, so only classes with compiled CSS are offered.
- Breakpoint-aware `audit:class-coverage`: tokens outside the theme's breakpoints are skipped with a summary line instead of failing the gate; unavailable tokens remaining on saved content are documented as preserved no-ops.
- New `src/config/option-coverage.mjs` shared rule module (suffix detection + option filtering) used by both editor loaders and the audit.

### Fixed

- `npm run build` no longer fails with 66 `missing-css-emitter` errors when the theme defines fewer breakpoints than the built-in Bootstrap-style supersets.
- The regression gate no longer audits stale or missing compiled CSS before its own build. Class coverage remains enforced after compilation and through the standalone command.

### Changed

- New-build-only cleanup: removed retired Content Wrapper ordering/self-alignment attributes and the unused implicit full-spacing schema fallback.
- Core enhancement registration now includes only active configurations; heading, list, list-item, and buttons remain standard WordPress blocks without empty plugin wrappers.
- Shared class controls load only the consumed display, position, and z-index map entries. Raw token catalogs, span selectors, and CSS utilities are unchanged.
- Column width controls no longer duplicate automatic parent styling through a manual notice/button or parent-state subscription.
- Carousel editor scrolling no longer uses child-count state and duplicate scrollbar helper classes; preview classes, IDs, saved content, and frontend behavior are retained.
- Accordion actions import the supported WordPress 6.9 Interactivity API directly, retaining their synchronous event wrappers and keyboard behavior.
- Custom blocks register from compiled metadata only; removed the raw-source path fallback and resolver closure.
- Removed the unused `pkg` executable-packager dependency. Plugin ZIP generation continues through `wp-scripts`.
- Updated block inventories, extension examples, and theme-derived width-tab documentation. The plan and verification record are in [New-build KISS cleanup plan](kiss-cleanup-plan.md).

## 1.2.0 - 2026-06-30

### Added

- Columns Layout Presets panel on parent `core/columns` inspector.
- Responsive layout presets:
  - `1 mobile / 2 md+`
  - `1 mobile / 3 md+`
  - `1 mobile / 4 md+`
  - `1 mobile / 2 md / 4 lg+`
- One-time apply helper that writes existing child `core/column` Width Settings.
- Reset columns action that clears all child width attributes and reverts to default equal-width behavior.
- Admin help text, summaries, and confirmation/warning notices.
- Source-level regression checks for preset mappings, UI, and docs.
- User and developer documentation for presets and reset behavior.

### Fixed

- Editor broken states where the active tab item content was hidden due to parent/child active-tab state desync.
- Styles not loading.
- Modal audit fixes.

### Changed

- Generalized preset data model from single `mdColumns` field to per-preset `widths` maps with a derived breakpoint clear list.
- Extracted shared no-child-columns warning constant.
- Removed the unused `settings.custom.framework.halfGap` token field from generated framework tokens after columns moved to `--wp--style--block-gap` based sizing.
- General audit and code quality improvements across editor and render paths.

### Validation

- `npm run lint:all` passed.
- `npm run build` passed.
- `npm run regression:gate` passed.

## 1.1.8 - 2026-03-30

### Changed

- Frontend class-family detection now uses shared manifest entries from `data/class-families.json`.
- Added `data/class-family-baseline.snapshot.json` fixtures for parity checks.
- Updated `scripts/audit-class-coverage.mjs` to validate:
  - manifest schema/parity
  - runtime matcher synchronization
  - CSS selector coverage by family routing
- Updated `scripts/check-regression-quality.mjs` duplicate normalization to ignore block comments/docblocks before snippet matching.
- Removed repeated class-sync logic in multiple block `edit.js` files via `src/utils/use-sync-generated-classes.js`.
- Removed repeated render class/block-id logic via `inc/render-helpers.php` and usage updates in dynamic block renderers.
- Reduced complexity hotspots by splitting large source files into focused modules:
  - `inc/assets-token-detection.php`
  - `scripts/lib/regression-quality-source-checks.mjs`
  - `scripts/lib/style-token-formatters.mjs`
  - `scripts/lib/style-token-spacing.mjs`
  - block/formats helper modules under `src/blocks/**` and `src/formats/**`
- Updated plugin docs to document manifest-backed matching and troubleshooting flow.

### Behavior

- No intentional class routing or frontend enqueue behavior changes for supported class families.
- Utilities default remains `both` (Editor + front end).

### Validation

- `npm run lint:all` passed.
- `npm run build` passed.
- `npm run audit:class-coverage` passed (`331` tokens validated).

## Prior Releases

- Earlier release entries are not yet backfilled in this file.
