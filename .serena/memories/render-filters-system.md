# Render filters and block context

`inc/render-filters.php` loads the PHP files in `inc/render-filters/`. Each filter file registers its own hooks. Use a block-specific hook for a change limited to one block. Return the original markup when the feature does not apply.

## Where markup changes

| File | Hook or target | Behavior |
| --- | --- | --- |
| `image.php` | `render_block_core/image` | Forces lazy loading and async decoding unless `disableForcedLazyLoading` is set. |
| `cover.php` | `render_block_core/cover`, priority 10 | Handles image loading, deferred background videos and plugin embeds. Native video embeds take precedence. |
| `wcag-cover-video.php` | `render_block_core/cover`, priority 20 | Adds the native background video motion control and accessibility attributes. Handles optional poster preloading. |
| `lazy-video.php` | `render_block_core/video` and `render_block` | Defers video sources when requested. The general filter applies download, picture-in-picture and context-menu deterrents to native videos in rendered blocks, including videos without lazy loading. |
| `custom-play-button.php` | `render_block_core/video` | Adds the custom overlay when `useCustomPlayButton` is enabled. |
| `columns.php` | `render_block_core/columns` | With `isList`, assigns list semantics to the container and its direct columns. |
| `modal-button.php` | `render_block_core/button` | With `triggerModal` and `modalId`, converts the link to a dialog trigger. |
| `accordion-interactive.php` | `render_block_fs-blocks/accordion-interactive` | With `openFirstItem`, sets `fs-open`, ARIA state and the wrapper's `activeItem` or `activeItems`. |

Use `WP_HTML_Tag_Processor` for class and attribute edits. `columns.php` uses `WP_HTML_Processor` to check depth. For the modal trigger, `modal-button.php` marks the anchor, removes link attributes and adds the dialog attributes and Interactivity API bindings. `fs_core_enhancements_convert_modal_trigger_anchor_to_button()` replaces the marked opening and closing tags.

## Content Showcase

`content-showcase-context.php` defines the accordion data collector. The Showcase registration in `inc/blocks.php` sets `skip_inner_blocks`. Its `render.php` provides `fs-blocks/content-showcase/accordionData` via `render_block_context` while rendering descendants and removes the filter in `finally`. The gallery declares `usesContext` and reads that key from `$block->context`.

See the [Showcase guide](../../src/blocks/content-showcase/README.md) for item selection, nested Showcases and the client event contract.
