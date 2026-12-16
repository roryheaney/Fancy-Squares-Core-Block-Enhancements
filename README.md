# Fancy Squares - Core Block Enhancements

Extend core blocks with token-driven classes, responsive width controls, and interactive block behavior.

## Current Version

-   `1.3.1`

## Requirements

-   WordPress 6.9+ (tested through 7.2)
-   PHP 7.2.24+ for WordPress 6.9 or PHP 7.4+ for WordPress 7.0–7.2
-   Node 20.x and npm 10+ for local builds

## Quick Start

1. Use Node 20 (`nvm use` if applicable).
2. Install dependencies: `npm install`
3. Build assets: `npm run build`
4. Activate the plugin.
5. (Optional) Enable custom blocks in **Settings > Fancy Squares Blocks**.
6. In the editor, use the inspector panels on supported blocks.

## Release Artifact

-   Run `npm run plugin-zip` to build and package `fancy-squares-core-enhancements.zip` in the plugin root.
-   Packaging stops if the plugin header, stable tag, README, or lockfile version differs from `package.json`.
-   The command runs a clean production build using the configured theme tokens. Stop any active build watcher before packaging.
-   The ZIP contains the compiled assets, PHP files, `data/class-families.json`, and `readme.txt`.
-   Source checkouts are for development; production installs should use release zips.

## Key Default Behavior

-   Frontend runtime (`build/frontend.js`) is loaded only when required by rendered blocks.
-   Frontend style bundle (`build/frontend-styles.css`) is loaded only when required by rendered classes/features.
-   Frontend asset handles are registered on `init` so render-time conditional enqueues work before `wp_head()` in block themes.
-   All native `<video>` elements in rendered blocks receive `controlsList="nodownload"`, `disablePictureInPicture`, and context-menu suppression independently of lazy loading. These are best-effort UI deterrents, not download protection: browsers may ignore them, and Firefox's Shift + right-click bypasses context-menu suppression. Videos outside block rendering and iframe players are unaffected.
-   Native Cover background videos automatically receive `tabindex="-1"`, `aria-hidden="true"`, and a keyboard-accessible SVG Pause Motion / Play Motion control as the Cover's first child. Its `aria-label` follows the playback action. A decorative spinner appears only during initial autoplay loading and disappears when the video is ready or the visitor interacts; later Play/Pause clicks and buffering do not show it again. Clicking Pause cancels pending playback and deferred lazy autoplay. Paused preloading does not show the spinner. The plugin supplies the control's positioning, icon states, 44px target, spinner, and keyboard-focus styles; the active theme can override its appearance through its color tokens and styles. Image backgrounds, nested content videos, and iframe embeds are unchanged.
-   Native Cover video embeds take priority over saved plugin embeds. The editor hides the plugin media panel for native embeds and keeps the saved plugin URL.
-   **Support reduced motion** is enabled by default for each native video Cover in the editor's **Cover Settings** panel, directly below **Lazy Load Video**. Visitors who prefer reduced motion see the existing core poster without autoplay and can explicitly choose Play Motion. Switching it off leaves autoplay to WordPress and keeps the playback controls. WordPress 7.2 still respects reduced motion independently. See [Cover video accessibility](docs/plugin/user-guide.md#cover-video-accessibility) for details and rollback steps.
-   **Prioritize poster image (LCP)** is off by default. Enable it for a native video Cover above the fold to preload its poster in block themes that render before `wp_head()`.
-   Carousels with fewer than two slides omit autoplay, Play/Pause, arrows and dots. When shown, Play/Pause comes first in the carousel's keyboard order.
-   Carousels automatically respect reduced motion. With two or more slides, configured autoplay starts paused, slide transitions are instant, and a Play/Pause control is available even if normally hidden. Explicit Play starts the configured autoplay. Switching back to normal motion does not automatically resume it. See [Carousel reduced motion](docs/plugin/user-guide.md#carousel-reduced-motion).
-   Autoplay carousels pause persistently on hover, focus, keyboard interaction, manual navigation, indicators, and swipe. The Play/Pause label, icon, and live region follow playback state; explicit carousel **Play** or Cover **Play Motion** resumes after interaction, with the carousel control revealed if normally hidden.
-   Autoplay also suspends while the page is hidden, including after explicit Play under reduced motion. Returning to the page does not undo an explicit pause.
-   Explicit Cover **Pause Motion**, including loading cancellation, sets the page-local `html.fs-motion-paused` class and dispatches `fs:motionchange` on `document`. **Play Motion** clears it, plays that Cover, and restarts configured autoplay for carousels currently on the page. Carousels without autoplay are unchanged. While the class is set, carousel transitions and accordion height transitions are instant, and active transitions settle. This flag has no persistence or settings. Explicit Play can start playback under the operating system's reduced-motion preference, but carousel transitions remain instant and accordion height animations remain disabled. Preference changes alone do not resume playback. Media errors, buffering, native pause, and completion never change the flag.
-   Tabs, dropdowns and galleries render their initial selection on the server. Each Showcase shares its accordion data with its gallery through WordPress block context.
-   Accordions automatically respect reduced motion: panels open and close without height animation or the transition fallback delay, preserving keyboard behavior and show/hide events. Normal-motion visitors retain the existing animation. See [Accordion reduced motion](docs/plugin/user-guide.md#accordion-reduced-motion).
-   Accordions offer **Allow multiple items open** in the parent block's **Accordion Settings**. It defaults off. Enable it to keep other panels open until individually closed; **Open First Item** still opens only the first panel on page load.
-   Theme integrations that initialize newly inserted video markup use `window.fsInitializeVideo(root)`.
-   Utilities CSS mode now defaults to `Editor + front end` (`both`).
-   `npm run regression:gate` enforces first-paint parity and interaction performance guard invariants for interactive blocks.

## Responsive Utility Coverage (Theme Breakpoints)

Responsive utility classes (e.g. `d-lg-none`, `align-items-md-center`, `pt-lg-4`)
are only offered in the editor and only compiled into CSS for the breakpoints
your theme defines in `settings.custom.framework.breakpoints`. The plugin
derives breakpoint keys from generated tokens (`npm run tokens:site`) and
validates option entries at load and during `npm run build`
(`audit:class-coverage`).

Copy the root `.env.example` to `.env` and set `FS_THEME_JSON_PATH` to the active
theme's `theme.json` for theme-specific builds. The token generator loads this
optional local file on Node 20.12+; exported shell/CI variables take precedence.
The real `.env` is ignored by Git. The generator does not discover WordPress's
active theme automatically; without a configured source or plugin-local
`theme.json`, it uses the bundled defaults. See [Build and Tokens](docs/plugin/build-and-tokens.md).

**Verified behavior:** every class the editor offers has compiled CSS for the
active theme; classes outside the theme's breakpoints are not offered. Saved
content that already uses unavailable classes (e.g. `d-xl-none`) is preserved —
the class stays in the markup and re-renders untouched, but has no CSS until
the breakpoint is enabled.

### Preventing configuration errors

-   After changing `theme.json` framework breakpoints or spacing, always run
    `npm run tokens:site && npm run build`. Stale generated artifacts are the
    most common cause of "missing classes".
-   Do not hardcode extra options into `data/bootstrap-classes/*.js` or controls;
    add breakpoints in `theme.json` instead and regenerate.
-   Keep `build/` present and current. Custom blocks register only from compiled
    metadata; missing build metadata skips the affected registrations. Source
    files are build inputs, not a deployment fallback. Deploy compiled release ZIPs.
-   If `npm run build` fails with `invalid-generated-tokens`, the theme's
    breakpoints are malformed or tokens were not regenerated — use an object of
    `key: "CSS length"` (e.g. `"xl": "1280px"`) — then rebuild.

### Enabling xl / xxl (or custom) breakpoints

1. Edit your theme's `theme.json`:

    ```json
    "custom": {
      "framework": {
        "breakpoints": {
          "xs": "0", "sm": "640px", "md": "768px", "lg": "1024px",
          "xl": "1280px", "xxl": "1536px"
        },
        "containerMaxWidths": {
          "sm": "42rem", "md": "56rem", "lg": "80rem",
          "xl": "72rem", "xxl": "84rem"
        }
      }
    }
    ```

2. Run `npm run tokens:site && npm run build`.
3. Confirm `audit:class-coverage` prints `[coverage] OK` and the skipped-token
   count drops to 0.
4. Reload the editor; xl/xxl options now appear and emit CSS.

### Troubleshooting

-   **xl/xxl options missing but wanted** → the theme does not define those
    breakpoints; follow "Enabling xl / xxl" above.
-   **Class in editor, no effect on frontend** → confirm the selector exists in
    `build/utilities.css`; if missing, regenerate tokens and rebuild.
-   **Legacy `xl`/`xxl` class in existing markup** → it is preserved but has no
    CSS. Either enable the breakpoint (above) or re-select an available class.
-   **Audit fails with `missing-css-emitter`** → a data file offers a token the
    theme can't cover; regenerate tokens and verify the token's breakpoint
    position (prefix-style tokens place it after the prefix, property-style
    tokens place it before the final value segment).

## Documentation Map

-   User usage and block behavior: [docs/plugin/user-guide.md](docs/plugin/user-guide.md)
-   Frontend bundles, enqueue triggers, class matrix, and troubleshooting: [docs/plugin/frontend-assets-and-classes.md](docs/plugin/frontend-assets-and-classes.md)
-   Block extension architecture and implementation workflows: [docs/plugin/developer-guide.md](docs/plugin/developer-guide.md)
-   Build scripts and token source pipeline: [docs/plugin/build-and-tokens.md](docs/plugin/build-and-tokens.md)
-   Class-family registry and baseline fixtures: [docs/plugin/class-families.md](docs/plugin/class-families.md)
-   Responsive utility coverage and breakpoint configuration: [Responsive Utility Coverage](#responsive-utility-coverage-theme-breakpoints)
-   Maintenance and regression policy: [docs/plugin/maintenance-regression-policy.md](docs/plugin/maintenance-regression-policy.md)
-   Release notes: [docs/plugin/release-notes.md](docs/plugin/release-notes.md)

## Supported Blocks (Grouped)

-   Core extension blocks: `core/paragraph`, `core/columns`, `core/column`, `core/cover`, `core/group`, `core/image`
-   Core filter-enhanced blocks: `core/video`, `core/button`, `core/image`
-   Custom FS blocks: `fs-blocks/*` family (for example accordion, tabs, content showcase, carousel, modal, alert, content wrapper)

For full per-block behavior and control details, use [docs/plugin/user-guide.md](docs/plugin/user-guide.md).

These lists identify plugin enhancements, not an inserter allowlist. Other core
blocks remain available. This plugin targets new builds; retired extension
attributes are not maintained as a legacy compatibility layer.

## Quick Examples

### Custom Block Extension Pattern

This is the pattern used in `src/extensions/register-extensions.js`:

```js
import { registerBlockExtension } from '@10up/block-components';
import BlockEdit from '../components/BlockEdit';
import { generateClassName, generateAttributes } from '../utils/helpers';
import { BLOCK_CONFIG } from '../config/blockConfig';

registerBlockExtension( 'core/paragraph', {
	extensionName: 'custom-paragraph',
	attributes: generateAttributes( BLOCK_CONFIG[ 'core/paragraph' ] || {} ),
	Edit: BlockEdit,
	classNameGenerator: ( attrs ) =>
		generateClassName( attrs, 'core/paragraph', BLOCK_CONFIG ),
} );
```

### `theme.json` Token Source Pattern

Token generation reads spacing/framework values from `theme.json` and then `npm run tokens` builds plugin artifacts:

```json
{
	"version": 3,
	"settings": {
		"spacing": {
			"spacingSizes": [
				{ "slug": "0", "size": "0" },
				{ "slug": "40", "size": "1rem" }
			]
		},
		"custom": {
			"framework": {
				"breakpoints": { "sm": "576px", "md": "768px", "lg": "992px" },
				"containerMaxWidths": {
					"sm": "540px",
					"md": "720px",
					"lg": "960px"
				}
			}
		}
	}
}
```

For full token-source precedence and consumed fields, use [docs/plugin/build-and-tokens.md](docs/plugin/build-and-tokens.md).

## Release Notes

-   Current and historical release notes: [docs/plugin/release-notes.md](docs/plugin/release-notes.md)

## Troubleshooting: Class In Editor, Not On Frontend

1. Confirm whether the class family belongs to `frontend-styles` or `utilities`.
2. Confirm rendered markup includes the expected class token.
3. Confirm Utilities mode is not `off` when using utility-style classes.
4. Confirm frontend asset handles register on `init`, not `wp_enqueue_scripts`.
5. Confirm your theme outputs `wp_footer()`.

Use the full checklist in [docs/plugin/frontend-assets-and-classes.md](docs/plugin/frontend-assets-and-classes.md#quick-troubleshooting).

## Notes

-   `core/image` supports responsive, theme-based padding alongside its image loading controls.
-   If docs ever conflict with code, trust code and update docs.
