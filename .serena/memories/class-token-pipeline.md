# Class/Token Pipeline

How framework tokens flow from theme.json through generation scripts into editor controls and CSS output. This is the backbone of the token-driven class system.

## Token generation flow

**Source resolution** (in `scripts/generate-style-tokens.mjs`):
```
--theme-json-path (CLI arg) → FS_THEME_JSON_PATH (env) → local plugin theme.json → data/style-tokens.default.json
```

**Generated outputs** (run via `npm run tokens:site` or as part of `npm run build`):
1. `src/config/generated/framework-tokens.js` supplies spacing, breakpoint keys, option sets and block controls.
2. `src/styles/generated/_framework-tokens.scss` supplies matching Sass maps.
3. `data/utility-classes/generated-spacing-options.js` supplies spacing and custom class options.

## Responsive controls

WordPress supplies breakpoint limits through `settings.viewport` at runtime. The plugin calls `wp_get_viewport_media_queries` with the active theme's settings for the Tablet and Mobile stylesheets. Extra theme breakpoints use minimum widths compiled at build time.

`src/config/class-options-map.js` groups options by viewport. `src/config/viewport-options.mjs` places the viewport name in utility classes for both the editor and `scripts/audit-class-coverage.mjs`. The audit checks the generated CSS against the class manifest.

See `examples/theme.json` and `docs/plugin/theme-configuration.md` for supported values.

## Span format system (`src/formats/span-format.js`)

RichText inline token editing — lets users apply framework classes to `<span>` elements within paragraph/heading text.

**Key functions**:
- `classifySpanTokens(classAttr, loadedClassOptions)` — parses existing span className, groups tokens by category (display/margin/padding/position/other). Uses option value lists to classify.
- `parseSpanStyleDeclarations(styleAttr)` — extracts `color`, `background-color` from inline styles; preserves unknown declarations as `otherStyleDeclarations`.
- `EditSpan` component — modal UI with token fields per category + color pickers. Palette-first color controls (CSS custom property names) with custom value entry.
- Registered via `registerFormatType` from `@wordpress/rich-text`.

**Invariants** (from AGENTS.md):
- Preserve unknown existing classes and inline style declarations when updating a span.
- Maintain structured selectors for token classes (no regression to raw free-form editing).
- Color controls are palette-first with optional custom value entry.

## Cross-references
- `mem:block-extensions-system` — how `BLOCK_CONFIG` drives attribute generation which this system reverses in `generateClassName`.
- `mem:asset-enqueue-system` — `class-families.json` + `assets-token-detection.php` detect generated tokens in rendered HTML to trigger conditional CSS.
