# User Guide

## Editor Usage

### Token class selectors

The **Visibility / Position Classes** panel exposes curated utility-style tokens. Use **Show Values** to toggle between labels and raw class values.

### Width Settings (`core/column`)

- Width classes emit tokens like `wp-block-column--column-6` or `wp-block-column--column-md-4`.
- `Auto` stores `auto` in the width attribute and does not emit a width class.
- `Inherit` clears the width attribute.

The Base tab applies at all widths. Responsive tabs and their dimensions come
from the configured theme's generated breakpoints rather than a fixed list.

When any child column has custom width values, parent `core/columns` is auto-updated with `is-style-bootstrap`. When no widths are set, that class is removed. No manual parent-style button or separate setup step is needed.

### Columns Layout Presets (`core/columns`)

The **Columns Layout Presets** panel applies common responsive layouts to the current child columns. Choose a preset and select **Apply layout preset** to set each child column's Width Settings once.

Preset applications update child column Width Settings once. Individual child columns remain editable afterward.

Presets:

- `1 mobile / 2 md+`: sets Base to 12 columns and Md+ to 6 columns.
- `1 mobile / 3 md+`: sets Base to 12 columns and Md+ to 4 columns.
- `1 mobile / 4 md+`: sets Base to 12 columns and Md+ to 3 columns.
- `1 mobile / 2 md / 4 lg+`: sets Base to 12 columns, Md to 6 columns, and Lg+ to 3 columns.

Applying a preset clears non-declared breakpoint width values so the selected layout carries upward.

**Reset columns** clears all width attributes on every child column. Reset removes applied widths so columns revert to default equal-width behavior. After reset, the parent `is-style-bootstrap` class is removed automatically when no child widths remain custom.

### Spacing controls

Padding, margin, and negative margin panels appear only for blocks configured in `BLOCK_CONFIG`.

- Positive spacing examples: `pt-3`, `ms-lg-4`
- Negative spacing uses `-n`: `mt-n2`

### Block-specific toggles

- List Settings: adds list semantics to `core/columns` and `core/column`
- Media Settings: lazy video loading, custom play overlay, forced image lazy-loading opt-out
- For a Cover with an image or uploaded video, enable **Use embed background** and paste a YouTube or Vimeo URL. When you select a native WordPress video embed, WordPress controls the player and the plugin hides its Cover panel. Switching back to an image or uploaded video restores the saved plugin settings.
- Cover reduced motion: for native video Covers, **Support reduced motion** appears directly below **Lazy Load Video** in **Cover Settings**, defaults to enabled, and can be disabled independently for each Cover
- Modal Settings: converts `core/button` into a modal trigger

### RichText span format

Use the **Span** toolbar button to apply inline utility classes and optional text/background colors. Unknown existing classes/styles are preserved.

## Supported Blocks

Core blocks with plugin-specific enhancements:

- `core/paragraph`
- `core/columns`
- `core/column`
- `core/cover`
- `core/group`
- `core/video` (filter/toggle features)
- `core/button` (modal trigger conversion)
- `core/image` (responsive padding, lazy loading and opt-out)

Other WordPress core blocks remain available normally. The global RichText span
format is independent of these per-block enhancements.

Custom blocks (`fs-blocks/*`) are disabled by default and can be enabled in settings.

## Output Behavior

### Cover video poster priority

For a native video Cover above the fold, set a poster image and turn on
**Prioritize poster image (LCP)** in **Cover Settings**. This is off by default.
When the Cover renders before `wp_head()`, WordPress preloads the poster at high
priority. Removing the poster stops the preload. Video lazy loading and reduced
motion settings work independently.

### Cover video accessibility

Native `core/cover` background videos receive a keyboard-accessible **Pause Motion / Play Motion** button as the Cover's first child, before its media and content. The decorative video has `tabindex="-1"` and `aria-hidden="true"`; the button stays available when playback is paused. The control uses decorative inline SVG play/pause icons and a changing `aria-label` of **Pause Motion** or **Play Motion**, including while initial playback is pending. The plugin's frontend stylesheet provides its positioning, circular 44px target, icon states, spinner, and visible keyboard-focus outline. The active theme can override its appearance using color tokens and styles without supplying the functional baseline. Image backgrounds, ordinary content videos, nested block videos, and iframe embeds are not modified by this feature.

A decorative spinner temporarily replaces the SVG icon only during initial autoplay loading. It disappears when the video is ready or the visitor interacts and does not return for later Play/Pause clicks or buffering. The button stays enabled: clicking Pause cancels a pending Play request, including autoplay awaiting a lazy source. On pause/cancellation, completion, media errors, or rejected Play requests, its accessible name becomes **Play Motion**. Outside initial loading, the spinner uses `display: none` and leaves no reserved gap. Preloading while paused does not show it, and its animation respects reduced motion. `.fs-cover-video-toggle__spinner` is decorative (`aria-hidden="true"`) and displayed only when `.fs-cover-video-toggle` has `is-loading`; the button's `aria-label` supplies its accessible name without visible text.

Explicit **Pause Motion** or loading cancellation also pauses page motion through `html.fs-motion-paused` and the native `fs:motionchange` event on `document`. Carousels stop autoplay and use instant transitions; accordions stop height animation. Explicit **Play Motion** clears the class, plays that Cover, and restarts configured autoplay for carousels currently on the page. Carousels without autoplay remain manual, and pages without carousels need no additional handling. This page-local choice resets on reload and adds no setting. Explicit Play can start playback under the operating system's reduced-motion preference, but carousel transitions remain instant and accordion height animations remain disabled. Preference changes alone do not resume playback. Buffering, errors, rejected playback, native pause, and media completion do not change the class.

Select a Cover with a native video background and open **Cover Settings**. **Support reduced motion** appears directly below **Lazy Load Video** and is enabled by default for each Cover, including existing Covers without an explicit setting:

- The frontend filter removes autoplay before the browser parses the video and preserves its original autoplay intent in a data attribute. Saved video HTML and the existing core `poster` attribute are unchanged; the per-block setting is stored as the boolean `supportReducedMotion` block attribute.
- With `prefers-reduced-motion: reduce`, the video remains stopped and displays its existing poster until the visitor chooses **Play Motion**. This also applies when the video source is lazy-loaded.
- Without reduced motion, videos originally configured for autoplay start normally, subject to browser autoplay restrictions. Videos without autoplay remain stopped.
- Visitors can explicitly play or pause regardless of their motion preference. Pausing freezes the current frame; it does not restore the poster after playback has started.
- Enabling reduced motion while the page is open pauses playback. Disabling that visitor preference does not automatically resume playback; the visitor can choose **Play Motion**.
- With JavaScript disabled and this setting enabled, autoplay remains off and the existing poster stays visible. The JavaScript-powered button is hidden.
- The plugin does not generate a poster or substitute the post's featured image. Use the Cover block's existing **Set poster image** option. Without a poster, no fallback image is supplied.

To turn off reduced-motion handling by the plugin for one Cover, disable **Support reduced motion**, save the page or template, and refresh the frontend. Clear cached HTML if necessary. The playback button remains available. WordPress 7.2 can still pause autoplay for visitors who prefer reduced motion. Re-enable the toggle and save to restore early autoplay prevention and live preference handling.

There is no sitewide reduced-motion checkbox in **Settings > Fancy Squares Blocks**. The previously introduced sitewide option is no longer read; this control belongs to each Cover's block settings. The toggle is hidden for image backgrounds and embed mode, retaining its value if the Cover later returns to a native video background.

Both settings use the existing WordPress [Cover video poster image](https://wordpress.org/documentation/article/cover-block/#set-poster-image-for-videos). The browser reports the visitor's motion preference through [`prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion).

### Carousel reduced motion

With fewer than two slides, the carousel omits autoplay, Play/Pause, arrows and
dots. With multiple slides, the Play/Pause button comes before the slides in
the tab order whenever it is visible.

Carousels automatically respect `prefers-reduced-motion`; there is no new block toggle or global option. Swiper 11.1.1's bundled A11y module provides labels, roles, focus handling, and announcements, but does not automatically suppress motion based on this preference.

- With reduced motion, autoplay-configured carousels initialize paused before any autoplay starts. Manual navigation and pagination use instant transitions, including fade-mode carousels.
- A **Play** control is available for autoplay-configured carousels even if **Show Play/Pause Button** is off. Once revealed for reduced motion, it stays available for that page session. With normal motion on initial load, the editor's visibility setting is preserved.
- Explicit carousel **Play** or Cover **Play Motion** starts the originally configured autoplay, retaining its delay. Hover, focus, keyboard interaction, navigation arrows, indicators, and swipe stop autoplay persistently and reveal the control if hidden. Mouse leave or focus leaving does not resume it; an explicit Play action is required. Activating the carousel's Play with the mouse or Enter/Space is not immediately paused by its interaction handling.
- Enabling reduced motion while browsing stops autoplay and changes future transitions to instant. Disabling reduced motion restores the configured transition speed but does not restart autoplay. Choose **Play** to resume.
- The Cover's manual page-motion pause has the same carousel effect, including at initialization. Active slide/fade transitions settle immediately. Cover **Play Motion** restarts configured autoplay and restores the configured speed only when the operating system allows motion. Explicit carousel **Play** and Cover **Play Motion** remain available under reduced motion, with instant carousel transitions.
- Carousels with autoplay disabled remain manual and do not gain a Play/Pause control. Reduced motion still makes their transitions instant.
- The Play/Pause icon and accessible label follow the playback intent. Swiper's wrapper announcements are `off` while autoplay runs and `polite` when it stops.
- Autoplay suspends while the page is hidden, including after explicit Play under reduced motion. It resumes on return only if playback was not explicitly stopped in the meantime.

To verify in Firefox, set the Number preference `ui.prefersReducedMotion` to `1` in `about:config`, then reload. Expect no autoplay, a Play control, and instant manual navigation. Set it to `0` and reload to check normal behavior; reset the preference afterward to follow the operating system again.

### Accordion reduced motion

Accordions automatically respect `prefers-reduced-motion`; no new block setting or global option is required.

- With reduced motion, opening and closing panels have no height transition. Their completion callbacks run immediately instead of waiting for `transitionend` or the 450 ms fallback.
- Existing active-item state, classes, keyboard navigation, focus behavior, and show/hide event cancellation are preserved. The `shown.fs.accordion` and `hidden.fs.accordion` completion events still fire.
- The preference is checked for each transition. Changes while browsing apply to subsequent interactions; normal-motion visitors retain the existing 0.35-second height animation and transition fallback.
- The Cover's manual page-motion pause also disables height transitions. If it changes during an active transition, that transition completes immediately with its existing state updates and completion event; clearing the flag restores animation only when the operating system allows it.
- Rapid toggles and switching between panels do not retain a temporary `collapsing` state after a reduced-motion interaction completes.

To verify, enable reduced motion in the operating system or set Firefox's `ui.prefersReducedMotion` Number preference to `1`, then open, close, and switch accordion panels. Expect immediate completion, correct expanded state, and unchanged keyboard navigation. Set it to `0` to compare the normal animation.

### Other output behavior

- `generateClassName()` composes token, spacing, and width classes.
- `core/image` and cover background images are forced to `loading="lazy"` + `decoding="async"` unless `disableForcedLazyLoading` is set.
- `core/cover` embed mode (`useEmbedBackground`) supports YouTube and Vimeo only, normalizes YouTube to `youtube-nocookie.com`, and enforces autoplay/loop/muted non-interactive iframe background behavior.
- Carousel uses Swiper assets only when carousel blocks render.
- Frontend style/runtime bundles load conditionally based on rendered content.

For full asset-loading details, use [frontend-assets-and-classes.md](frontend-assets-and-classes.md).
