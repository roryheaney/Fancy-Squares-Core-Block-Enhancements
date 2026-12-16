# Frontend Assets and Classes

## What loads on a page

`inc/assets.php` registers the base frontend handles on `init`. Its `render_block` filter checks block attributes and rendered markup. This lets block themes enqueue assets while building the template before `wp_head()`.

| Asset | When the plugin requests it |
| --- | --- |
| `frontend-styles.css` | A matching class, Alert, Dynamic Picture, Carousel, a Video with a custom play button, or a native Cover background video outside plugin embed mode. |
| `utilities.css` | A matching utility token with utilities set to **Editor + front end**. |
| `frontend.js` | Carousel, Accordion Item, Showcase Gallery, Video with lazy loading or a custom play button, or Cover with a native background video or lazy loading outside plugin embed mode. |
| Swiper CSS and JS | Carousel. The plugin registers the CDN assets with integrity and crossorigin data. |

The plugin loads compiled bundles as needed. A matching class can load the entire bundle. It does not compile a separate stylesheet per page. Interactive blocks also declare their own script modules in `block.json`.

`inc/assets-token-detection.php` matches tokens against `data/class-families.json`. Native padding and margin values alone do not trigger utilities. The [class family guide](class-families.md) explains the manifest and audit fixtures.

## Utility CSS modes

Choose **Load Utilities CSS** in **Settings > Fancy Squares Blocks**. The option `fs_core_enhancements_utilities_css` affects the plugin's utility stylesheets. Controls and saved classes remain available.

| Setting | Editor | Front end |
| --- | --- | --- |
| Editor + front end (`both`, default) | Loaded | Loaded when a utility token matches |
| Editor only (`editor`) | Loaded | Site supplies the CSS |
| Off (`off`) | Site supplies the CSS | Site supplies the CSS |

`inc/admin.php` applies this choice in the editor. Column widths and other styles in `frontend-styles.css` load independently.

## Responsive styles

The base stylesheets include the default rules and any extra minimum widths compiled from the theme. For Tablet and Mobile, `fs_core_enhancements_enqueue_viewport_styles()` enqueues separate files using the media queries returned by `wp_get_viewport_media_queries()` for the active theme.

- A rendered `core/column` containing `fs-column-width-` requests the available `columns-tablet.css` and `columns-mobile.css` stylesheets. The editor loads column viewport styles with `index.css`.
- When the plugin loads utilities, it also requests the available `utilities-tablet.css` and `utilities-mobile.css` stylesheets. Each file depends on the base utilities stylesheet.
- For example, `fs-column-width-6` spans half a row. `fs-column-width-mobile-12` changes it to a full row on Mobile. See [Theme configuration](theme-configuration.md) for breakpoint examples and limitations.

## Quick Troubleshooting

1. Check whether the class belongs to the frontend styles or utilities in `data/class-families.json`.
2. For plugin-provided utility CSS on the front end, select **Editor + front end** (`both`).
3. Check that the rendered class matches a selector in the deployed build and that its media query applies at the current width.
4. Check the base registrations on `init` and conditional requests during `render_block` in `inc/assets.php`.
5. Verify that the theme calls `wp_head()` and `wp_footer()` so WordPress can print enqueued assets.
