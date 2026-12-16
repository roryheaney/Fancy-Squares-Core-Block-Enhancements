// Compound property names stay intact before the viewport, including multi-word values.
export const viewportToken = ( token, viewport ) =>
	token.replace(
		/^fs-(justify-content|align-items|align-self|mix-blend|translate-middle|z-index|[a-z]+)-/,
		'fs-$1-' + viewport + '-'
	);
