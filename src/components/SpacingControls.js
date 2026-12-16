import { getStyleForState, setStyleForState } from '@wordpress/block-editor';
import { PanelBody, SelectControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { frameworkSpacingScaleOptions } from '../config/generated/framework-tokens';

const sides = {
	all: [ 'top', 'right', 'bottom', 'left' ],
	horizontal: [ 'left', 'right' ],
	vertical: [ 'top', 'bottom' ],
	top: [ 'top' ],
	right: [ 'right' ],
	bottom: [ 'bottom' ],
	left: [ 'left' ],
};

const options = [
	{ value: '', label: __( 'None', 'fancy-squares-core-enhancements' ) },
	...frameworkSpacingScaleOptions
		.filter( ( { slug } ) => slug !== '0' )
		.map( ( { size, label } ) => ( {
			value: 'calc(-1 * ' + size + ')',
			label: '−' + label,
		} ) ),
];

export default function SpacingControls( {
	attributes,
	setAttributes,
	state,
	allowedControls,
} ) {
	const style = getStyleForState( attributes.style, state );
	const margin = style?.spacing?.margin;
	const change = ( edges, value ) => {
		const next = { ...margin };
		for ( const edge of edges ) {
			if ( value ) {
				next[ edge ] = value;
			} else {
				delete next[ edge ];
			}
		}
		setAttributes( {
			style: setStyleForState( attributes.style, state, {
				...style,
				spacing: { ...style?.spacing, margin: next },
			} ),
		} );
	};
	return (
		<PanelBody
			title={ __(
				'Negative margins',
				'fancy-squares-core-enhancements'
			) }
			initialOpen={ false }
		>
			{ allowedControls.map( ( side ) => {
				const edges = sides[ side ];
				const selected = options.find( ( { value } ) =>
					edges.every( ( edge ) => margin?.[ edge ] === value )
				);
				return (
					<SelectControl
						key={ side }
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={
							side.charAt( 0 ).toUpperCase() + side.slice( 1 )
						}
						options={ options }
						value={ selected ? selected.value : '' }
						onChange={ ( value ) => change( edges, value ) }
					/>
				);
			} ) }
		</PanelBody>
	);
}
