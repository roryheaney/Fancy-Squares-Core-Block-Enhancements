# Interactivity API blocks

For each block, compare the namespace in `render.php` with the store in `view.js`. The block's `viewScriptModule` loads the client code. Keep server-rendered markup and derived state consistent with the initial `data-wp-context`.

| Block | Store | State and behavior |
| --- | --- | --- |
| [Accordion](../../src/blocks/accordion-interactive/README.md) | `fancySquaresAccordionInteractive` | Starts closed. With `openFirstItem`, the targeted render filter sets `activeItem` in single mode or `activeItems` in multiple mode. |
| [Tabs](../../src/blocks/tabs-interactive/README.md) | `fancySquaresTabsInteractive` | PHP selects the first tab when present. The client uses `activeTab` and each trigger's `tabId`. |
| [Modal](../../src/blocks/modal/README.md) | `fancySquaresModal` | `currentModalId` identifies the visible modal. `modalStack` holds the opened entries and their triggers. |
| Advanced Dropdown | `fancySquaresAdvancedDropdown` | PHP resolves the initial selection for each menu. `initResponsivePanelsLayout` handles viewport changes and panel placement in the browser. |
| [Content Showcase](../../src/blocks/content-showcase/README.md) | `fancySquaresContentShowcase` | PHP passes accordion data to the gallery through block context. `data-wp-init="callbacks.initShowcase"` subscribes to the configured event and returns listener cleanup. |

## Events and transitions

- Accordion, Tabs and Modal dispatch bubbling events. Only `show` and `hide` are cancelable. `shown` and `hidden` report completion. The block guides above document each payload.
- Accordion uses `fs-transitioning` during height changes and `fs-open` for an expanded panel. With reduced motion it completes immediately. Guard against completing one transition twice when the fallback timer and `transitionend` compete.
- Showcase listens for `shown.fs.accordion` by default. It changes `activeItemId` only if the matching item has media.

## Keyboard handling and focus

- Accordion's `handleKeydown` moves among triggers with Up, Down, Home and End.
- Tabs' `handleKeyDown` uses the tablist orientation for arrow keys. Home and End jump to the ends. The handler focuses and activates the destination.
- Advanced Dropdown uses `handleToggleKeyDown` and `handleItemKeyDown` for navigation and Escape. Check focus, hover and mobile list-only behavior together.
- For a core Button, `inc/render-filters/modal-button.php` binds `actions.openModal` and `aria-haspopup="dialog"`. Modal and backdrop use `data-wp-class--fs-open`. Opening pushes the new `{ modalId, trigger }` entry. Closing pops it and restores the previous modal if present. Verify Tab wrapping, Escape when allowed and focus restoration on close.
