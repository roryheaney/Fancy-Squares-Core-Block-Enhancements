# Tabs Interactive Block

Local implementation notes for `fs-blocks/tabs-interactive`.

## Event Contract

The server selects the first tab when tabs are present. Selecting the active tab does nothing. The trigger buttons dispatch bubbling events when switching tabs.

- `hide.fs.tabs` on the previous trigger and `show.fs.tabs` on the next trigger are cancelable. Preventing either cancels the switch.
- `hidden.fs.tabs` and `shown.fs.tabs` report completion for their respective tabs.

### Event detail payload

- `from` is the previous tab ID.
- `to` is the next tab ID.
- `itemId` matches `from` for hide and hidden, or `to` for show and shown.

## Watcher Examples

```js
// Guard tab navigation.
document.addEventListener( 'show.fs.tabs', ( event ) => {
	if ( event.detail.to === 'restricted-tab' ) {
		event.preventDefault();
	}
} );

// Observe completed transitions.
document.addEventListener( 'shown.fs.tabs', ( event ) => {
	console.log( 'Tabs changed:', event.detail.from, '->', event.detail.to );
} );
```

## Source

- Runtime: `src/blocks/tabs-interactive/view.js`
