# Fancy Squares - Core Block Enhancements

Extend core blocks with token-driven classes, responsive width controls, and interactive block behavior.

## Current Version

-   `2.0.0`

## Requirements

-   WordPress 7.2+
-   PHP 7.4+
-   Node 20.x and npm 10+ for local builds

## Quick Start

1. Use Node 20 (`nvm use` if applicable).
2. Install dependencies with `npm ci`.
3. Run `npm run build` to generate tokens and compile assets. Without a configured theme, this uses the bundled defaults.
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
-   The plugin registers base frontend assets on `init`. When a block needs responsive CSS, it enqueues viewport styles with the active theme's media queries.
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

## Responsive styling and theme controls

This build targets new installations on WordPress 7.2 or later. Existing posts using the previous utility names or width attributes need conversion before upgrading. The plugin does not rewrite saved posts.

Use WordPress Dimensions and Layout for normal spacing and alignment. The editor's responsive mode selects the default, Tablet or Mobile styles. Each smaller viewport inherits the default independently. The theme can add minimum-width rules, control groups and utilities where needed.

Start with [examples/theme.json](examples/theme.json). It is a working example, excluded from the release ZIP. Merge the relevant keys into your theme and build against that file. See [Theme configuration](docs/plugin/theme-configuration.md) for every supported group, class naming and precedence.

For a local build using the example in PowerShell, run the following commands from the plugin directory.

```powershell
$env:FS_THEME_JSON_PATH = (Resolve-Path 'examples/theme.json').Path
npm run build
```

For production, point `FS_THEME_JSON_PATH` at the theme's real `theme.json` before running `npm run plugin-zip`. The build reads this file for plugin utilities. WordPress reads the active theme at runtime for native settings and viewport limits.

## Documentation Map

-   User usage and block behavior: [docs/plugin/user-guide.md](docs/plugin/user-guide.md)
-   Frontend bundles, enqueue triggers, utility modes and troubleshooting: [docs/plugin/frontend-assets-and-classes.md](docs/plugin/frontend-assets-and-classes.md)
-   Block extension architecture and implementation workflows: [docs/plugin/developer-guide.md](docs/plugin/developer-guide.md)
-   Build scripts and token source pipeline: [docs/plugin/build-and-tokens.md](docs/plugin/build-and-tokens.md)
-   Class-family registry and baseline fixtures: [docs/plugin/class-families.md](docs/plugin/class-families.md)
-   Responsive utility coverage and breakpoint configuration: [Theme configuration](docs/plugin/theme-configuration.md)
-   Maintenance and regression policy: [docs/plugin/maintenance-regression-policy.md](docs/plugin/maintenance-regression-policy.md)
-   Block events and integration guides for [Accordion](src/blocks/accordion-interactive/README.md), [Tabs](src/blocks/tabs-interactive/README.md), [Modal](src/blocks/modal/README.md) and [Content Showcase](src/blocks/content-showcase/README.md).
-   [Release notes](docs/plugin/release-notes.md)

## Supported Blocks (Grouped)

-   Built-in extension controls apply to `core/paragraph`, `core/columns`, `core/column` and `core/cover`. The example theme adds utility controls to `core/group` and `core/image` as well.
-   Block-specific filters enhance `core/columns`, `core/cover`, `core/video`, `core/button` and `core/image`. Image supports native padding and loading controls without a custom theme configuration.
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
	attributes: generateAttributes( BLOCK_CONFIG[ 'core/paragraph' ] ),
	Edit: BlockEdit,
	classNameGenerator: ( attrs ) =>
		generateClassName( attrs, 'core/paragraph', BLOCK_CONFIG ),
} );
```

### Theme settings

See the [complete theme example](examples/theme.json) and the [build guide](docs/plugin/theme-configuration.md). Configure extra controls in the theme rather than editing generated JavaScript or SCSS.

## Troubleshooting: Class In Editor, Not On Frontend

1. Confirm whether the class family belongs to `frontend-styles` or `utilities`.
2. Confirm rendered markup includes the expected class token.
3. For plugin-provided utility CSS, choose **Editor + front end** (`both`) in **Settings > Fancy Squares Blocks**.
4. Check that the base frontend assets register on `init`.
5. Confirm your theme outputs `wp_footer()`.

Use the full checklist in [docs/plugin/frontend-assets-and-classes.md](docs/plugin/frontend-assets-and-classes.md#quick-troubleshooting).

## Notes

-   `core/image` supports responsive, theme-based padding alongside its image loading controls.
-   If docs ever conflict with code, trust code and update docs.
