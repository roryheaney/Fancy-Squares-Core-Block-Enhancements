=== Fancy Squares - Core Block Enhancements ===
Contributors: roryheaney
Tags: gutenberg, blocks, interactivity, editor
Requires at least: 7.2
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 2.0.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Adds responsive controls and theme-defined utilities to core blocks, plus interactive blocks such as accordions, tabs and modals.

== Description ==

Fancy Squares - Core Block Enhancements extends selected core blocks and provides optional custom blocks with WordPress Interactivity API features.

Version 2.0.0 targets new installations on WordPress 7.2 or later. Before upgrading an existing site, convert old utility classes and column width attributes in saved content and update matching theme CSS. The plugin does not migrate content automatically.

Highlights:

* Native WordPress spacing and alignment with optional theme-defined utility controls.
* Interactive custom blocks including accordion, tabs, content showcase, carousel, and modal.
* Conditional frontend runtime and style loading based on rendered block usage.
* Utilities stylesheet mode control in Settings > Fancy Squares Blocks.

Carousels load the Swiper library from jsDelivr.

== Installation ==

1. Upload the plugin folder to the /wp-content/plugins/ directory.
2. Activate the plugin through the Plugins screen in WordPress.
3. Open Settings > Fancy Squares Blocks and enable any optional custom blocks.
4. Use supported block controls in the editor.

== Frequently Asked Questions ==

= Does this plugin include optional custom blocks? =

Yes. Custom blocks are available and can be enabled from Settings > Fancy Squares Blocks.

= Does this plugin load all frontend assets on every page? =

No. Frontend runtime and styles are conditionally loaded based on rendered block features and classes.

== Upgrade Notice ==

= 2.0.0 =
Requires WordPress 7.2+. Convert old utility classes and column width attributes in saved content and update matching theme CSS before upgrading. No automatic migration.

== Changelog ==

= 2.0.0 =
* Use WordPress viewport settings for responsive spacing and column widths.
* Configure optional fs- utilities, extra breakpoints and block controls through theme.json at build time.
* Render initial tab and gallery selections on the server.

= 1.3.1 =
* Added responsive Image padding and optional poster preloading for video Covers.
* Placed Play/Pause before carousel slides and disabled autoplay, arrows and dots for fewer than two slides.

= 1.2.0 =
* Added Columns Layout Presets panel to core/columns with responsive presets (1 mobile / 2 md+, 1 mobile / 3 md+, 1 mobile / 4 md+, 1 mobile / 2 md / 4 lg+).
* Added Reset columns action to clear applied widths and revert to default equal-width behavior.
* Fixed editor broken states where the active tab item content was hidden.
* Fixed styles not loading.
* Modal audit fixes.
* General audit and code quality improvements.

= 1.1.8 =
* Stable release.
