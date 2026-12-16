# FS Content Showcase Block

## Purpose

The wrapper syncs its first accordion with a gallery. Each Showcase has its own selection.

## Structure

- Wrapper: `fs-blocks/content-showcase`
- Source (left column): `fs-blocks/accordion-interactive`
- Gallery (right column): `fs-blocks/showcase-gallery`

The gallery is restricted via `ancestor` so it must live inside the wrapper.

## Media selection

1. `fs_showcase_collect_accordion_data()` in `inc/render-filters/content-showcase-context.php` finds the first accordion outside nested Showcases. It reads each direct accordion item's `itemId` and `showcaseMediaId`.
2. The wrapper starts with the first item that has media and puts `itemsData`, `activeItemId` and `sourceEventName` in `data-wp-context`.
3. `callbacks.initShowcase` listens on the wrapper for a bubbling event, normally `shown.fs.accordion`. If `detail.itemId` matches an entry with media, it updates `activeItemId`. An item without media leaves the current selection in place.
4. The gallery uses derived state to show the selected media.

## Extending the source

[Tabs](../tabs-interactive/README.md) already emits `shown.fs.tabs` with `detail.itemId` set to the selected tab ID. The PHP collector currently reads only accordion items. Supporting tabs as a source would require storing tab media, collecting it on the server under the same IDs and selecting the tabs event. Changing `sourceEventName` alone cannot supply the media.

## Server-rendered gallery context

The Showcase collects media from its first accordion and passes the selection
to its galleries through `fs-blocks/content-showcase/accordionData`. Its
`render_block_context` filter runs only while rendering the inner blocks, so
galleries inside a Query Loop also receive their parent’s media. Each nested
Showcase supplies its own selection. The gallery uses the Showcase store even
when a different interactive block such as Tabs surrounds it.

## Media Notes

- Videos use `data-fs-lazy-video` and are loaded by `src/entries/frontend/index.js`.

## Key Files

- `block.json` - attributes, supports, providesContext
- `edit.js` - editor UI, layout settings, source event name
- `render.php` - computes context, emits `data-wp-context`
- `view.js` - event listener + derived state
- `style.scss` / `editor.scss` - layout and editor hints

