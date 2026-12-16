# Asset loading

Use the [frontend asset guide](../../docs/plugin/frontend-assets-and-classes.md) for the bundle list, block triggers, utility mode table and troubleshooting.

## Trace a missing style

1. In `inc/assets.php`, `fs_core_enhancements_register_frontend_assets()` registers the base handles on `init`. The `render_block` filter checks block names, attributes and rendered HTML. Block themes can run this before `wp_head()`.
2. In `inc/assets-token-detection.php`, trace the token from the attributes or rendered class list to `data/class-families.json`. A raw spacing value alone does not request the utilities bundle.
3. For utility CSS, check `fs_core_enhancements_utilities_css`. Only `both` allows the plugin to load frontend utilities. In the editor, `inc/admin.php` skips them when set to `off`. This setting does not hide the controls.
4. For Tablet and Mobile, inspect `fs_core_enhancements_enqueue_viewport_styles()`. It enqueues the theme's available viewport files with their base dependency and media query. Column styles use `index.css` in the editor and `frontend-styles.css` on the front end.

## Trace a missing script

- `enqueue_block_editor_assets` loads `build/index.js`. The admin `enqueue_block_assets` path loads editor canvas styles.
- Check `fs_core_enhancements_maybe_enqueue_frontend_runtime()` for the shared frontend script and Swiper. Interactive block modules are declared separately in `block.json`.
- A native Cover background video outside plugin embed mode requests both the shared script and frontend styles even when lazy loading is off.
- In `src/entries/frontend/index.js`, keep `initCoverVideoControls()` before `lazyLoadVideos()` so deferred sources cannot start playback before the autoplay decision. Custom play buttons and carousels initialize next.
- For newly inserted video markup, call `window.fsInitializeVideo(root)` after the runtime loads. It handles video context menus, lazy loading and custom play buttons.
