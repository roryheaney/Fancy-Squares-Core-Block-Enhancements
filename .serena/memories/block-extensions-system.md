# Block Extensions System

How core blocks get token-driven inspector controls and className generation. This is the primary mechanism for extending core/paragraph and core/columns with framework-aware class controls.

## Two parallel mechanisms (do not conflate)

### Mechanism 1: registerBlockExtension (token-class blocks)
- **File**: `src/extensions/register-extensions.js`
- **Library**: `registerBlockExtension()` from `@10up/block-components`
- **Scope**: Iterates `ALLOWED_BLOCKS` from `src/config/blockConfig.js` and registers one extension per core block.
- **What it does**: Adds custom attributes via `generateAttributes(config)`, renders inspector panels via `BlockEdit` component, generates className via `generateClassName(attrs, blockName, BLOCK_CONFIG)`.
- **Extension naming**: `custom-${blockName.replace('core/', '')}` (e.g. `custom-heading`, `custom-paragraph`).

### Mechanism 2: withCustomAttributes filter (special blocks)
- **File**: `src/extensions/core/block-enhancements.js`
- **Library**: `addFilter()` from `@wordpress/hooks`
- **Scope**: Hooks `blocks.registerBlockType` to add per-block attributes (NOT class tokens), and hooks `editor.BlockEdit` via HOC to inject specialized inspector controls.
- **What it does**: Adds attributes like `lazyLoadVideo`, `disableForcedLazyLoading`, `triggerModal`, `modalId`, `isList`, `useEmbedBackground`, `useCustomPlayButton`. Renders `ColumnsListControl`, `MediaControls`, or `ModalButtonControl` inspector components.

**Key distinction**: Mechanism 1 is for token-based classes (spacing, display, position, etc.). Mechanism 2 is for boolean/string feature toggles that PHP render filters read at output time.

## Inspector configuration

`src/config/blockConfig.js` combines built-in controls with `settings.custom.framework.blockControls`. Core blocks use `registerBlockExtension`. Plugin blocks register their attributes in their own entry points and pass generated classes to their render callbacks through `additionalClasses`.

Use WordPress Dimensions and Layout for native controls. `BlockEdit` reads the selected style state and uses the `style-state` inspector slot for Tablet and Mobile. Negative margins update native spacing with `getStyleForState` and `setStyleForState`. Utility selections only update the current viewport's options.

## Column widths

`WidthControls` sets a width from 1 to 12. Zero clears it. `columns-layout-presets.js` defines the keys shared by attribute registration, width controls and presets. CSS detects a direct child with an `fs-column-width-` class to wrap the parent. No parent attribute write is needed.

## Cross-references
- `mem:class-token-pipeline` — how token values are generated from theme.json, breakpoint system and controls.
- `mem:asset-enqueue-system` — where generated classes end up triggering conditional CSS enqueues.
- `mem:render-filters-system` — the filter-based attributes added by Mechanism 2 are read by PHP render filters.
