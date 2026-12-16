# Developer Guide

## Architecture Overview

This plugin extends blocks in two ways.

### 1) Core blocks via extension registration

Core blocks are extended through `registerBlockExtension()`.

- Block list: `src/config/blockConfig.js` (`ALLOWED_BLOCKS`)
- Extension registration: `src/extensions/register-extensions.js`
- Dynamic attributes: `generateAttributes()` in `src/utils/helpers.js`
- Class generation: `generateClassName()` in `src/utils/helpers.js`
- Inspector panels: `src/components/BlockEdit.js`

### 2) Custom blocks (`fs-blocks/*`)

Custom blocks with extension controls render `<BlockEdit {...props} />` in `edit.js` and sync generated classes to attributes for server rendering. Child blocks and purpose-built blocks may use direct editor controls instead.

Typical custom block flow:

- block registration: `index.js`
- editor: `edit.js`
- server output: `render.php`
- metadata: `block.json`

## Adding or Updating Features

### Add a core block to extension UI

For per-theme utility groups, follow [Theme configuration](theme-configuration.md). The block configuration derives `ALLOWED_BLOCKS` from enabled core entries. For new built-in controls, add the behavior to `src/config/blockConfig.js` and register corresponding class families in `data/class-families.json`. The editor and the CSS audit use `src/config/viewport-options.mjs` to insert breakpoint names.

### Add a custom block with extension controls

1. Create `src/blocks/your-block/` with `index.js`, `edit.js`, `block.json`, and `render.php`.
2. Register attributes (including generated extension attributes and `additionalClasses`).
3. Render `<BlockEdit {...props} />` in `edit.js`.
4. Use `generateClassName()` and sync to `additionalClasses`.
5. Output sanitized classes in `render.php`.
6. Add the block to `BLOCK_CONFIG` in `src/config/blockConfig.js`.
7. In `inc/blocks.php`, add a standalone block's slug, name, label, description and compiled path to `fs_core_enhancements_get_custom_blocks()`. For a child registered with its parent, list its slug under that parent in `fs_core_enhancements_get_child_block_slugs()` instead.
8. Run `npm run build`, enable the block in **Settings > Fancy Squares Blocks** and verify its editor and frontend output.

`generateAttributes()` uses the supplied configuration object, defaulting to an
empty configuration. Only configured spacing and class families are registered;
there is no implicit full-spacing schema or retired ordering/self-alignment
compatibility layer. This plugin targets new builds rather than old-schema migration.

For dynamically inserted video markup, call `window.fsInitializeVideo(root)`
with the containing DOM element after the frontend runtime has loaded. This
plugin-owned API is independent of the active theme's name; theme integrations
must use this name.

### Add block-specific toggle/behavior

1. Add attributes in `src/extensions/core/block-enhancements.js` (`blocks.registerBlockType` filter).
2. Add inspector UI in `src/inspector-controls/`.
3. Add server render filters in `inc/render-filters/` when needed.

## Responsive controls

`src/components/BlockEdit.js` reads `getSelectedBlockStyleState`. Viewport overrides use the `style-state` inspector slot. `SpacingControls.js` edits the selected margin with `getStyleForState` and `setStyleForState`. `WidthControls.js` writes one column width at a time. The parent wraps based on direct child width classes in `src/styles/components/_columns.scss`.

The parent preset panel in `src/inspector-controls/columns-layout-presets-control.js` applies a single update to the direct child columns. `src/inspector-controls/columns-layout-presets.js` defines the preset widths and reset keys, including extra breakpoints.

## Custom Block Deployment

Custom block catalog paths point directly to `build/blocks/`. Source metadata
under `src/blocks/` is not a runtime fallback. Keep catalog entries and sanitized
enablement independent of artifact availability; parent/child metadata guards
skip missing artifacts. Build before activating a source checkout and distribute
the compiled plugin ZIP for new installations.

## Maintenance and Regression Workflow

- For every feature/update, run `npm run regression:gate` before finalizing.
- Policy and required evidence format: `docs/plugin/maintenance-regression-policy.md`.
- The regression quality gate evaluates plugin code quality as a whole (`*.js`, `*.jsx`, `*.php`, `*.scss`, `*.mjs`), not only changed files, with exclusions documented in the maintenance policy.
- The core regression checks enforce first-paint parity invariants for interactive server render output via `scripts/lib/regression-first-paint-checks.mjs`.
- The core regression checks enforce interaction performance guard invariants for tabs/dropdown frontend behavior via `scripts/lib/regression-performance-guard-checks.mjs`.

## Guardrails

- Do not hand-edit generated outputs:
  - `build/**`
  - `src/config/generated/**`
  - `src/styles/generated/**`
  - `data/utility-classes/generated-spacing-options.js`
- Keep `block.json` at `apiVersion: 3`.
- Sanitize dynamic classes in server render output.
