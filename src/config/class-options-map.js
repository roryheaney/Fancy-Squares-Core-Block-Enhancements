import { extraBreakpointKeys } from './generated/framework-tokens';
import { viewportToken } from './viewport-options.mjs';

const forViewport = ( options, viewport ) =>
	options.map( ( { label, value } ) => ( {
		label: label + ' (' + viewport + ')',
		value: viewportToken( value, viewport ),
	} ) );

const groupByViewport = ( options, responsiveOnly = false ) => ( {
	default: [
		...( responsiveOnly ? [] : options ),
		...extraBreakpointKeys.flatMap( ( key ) =>
			forViewport( options, key )
		),
	],
	'@tablet': forViewport( options, 'tablet' ),
	'@mobile': forViewport( options, 'mobile' ),
} );

export const viewportOptions = ( options ) =>
	Object.values( groupByViewport( options ) ).flat();

const spacingOptions = ( options ) => ( {
	default: options.filter(
		( { value } ) => ! /-(tablet|mobile)-/.test( value )
	),
	'@mobile': options.filter( ( { value } ) => value.includes( '-mobile-' ) ),
	'@tablet': options.filter( ( { value } ) => value.includes( '-tablet-' ) ),
} );

let classOptionsMapPromise;
export const loadClassOptionsMap = () => {
	if ( ! classOptionsMapPromise ) {
		classOptionsMapPromise = import(
			'../../data/utility-classes/index.js'
		).then( ( options ) => ( {
			display: groupByViewport( options.displayOptions ),
			position: groupByViewport( options.positionOptions ),
			zindex: groupByViewport( options.zindexOptions ),
			padding: spacingOptions( options.paddingOptions ),
			margin: spacingOptions( options.marginOptions ),
			gap: spacingOptions( options.gapOptions ),
			alignSelf: groupByViewport( options.selfAlignmentOptions ),
			alignItems: groupByViewport( options.alignItemsOptions, true ),
			justifyContent: groupByViewport(
				options.justifyContentOptions,
				true
			),
			order: groupByViewport( options.orderOptions ),
			blendMode: groupByViewport( options.blendModeOptions ),
			custom: groupByViewport( options.customOptions ),
		} ) );
	}
	return classOptionsMapPromise;
};
