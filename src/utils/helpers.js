import { widthKeys } from '../inspector-controls/columns-layout-presets';

export function getDisplayValues( values, options, showValues ) {
	const result = [];
	for ( const value of values ) {
		const option = options.find( ( opt ) => opt.value === value );
		if ( option ) {
			result.push( showValues ? option.value : option.label );
		} else {
			result.push( value );
		}
	}
	return result;
}

export function getValuesFromDisplay( displayValues, options, showValues ) {
	const result = [];
	for ( const display of displayValues ) {
		const option = options.find( ( opt ) =>
			showValues ? opt.value === display : opt.label === display
		);
		result.push( option ? option.value : display );
	}
	return result;
}

export function getSuggestions( options, showValues ) {
	return options.map( ( item ) => ( showValues ? item.value : item.label ) );
}

export function generateAttributes( config = {} ) {
	const attributes = {};

	for ( const classType of config.classOptions || [] ) {
		attributes[ `${ classType }Classes` ] = {
			type: 'array',
			items: { type: 'string' },
			default: [],
		};
	}

	if ( config.dropdown?.attributeKey ) {
		attributes[ config.dropdown.attributeKey ] = {
			type: 'string',
			default: config.dropdown.default,
		};
	}

	if ( config.hasWidthControls ) {
		for ( const key of Object.values( widthKeys ) ) {
			attributes[ key ] = { type: 'string', default: '' };
		}
	}

	if ( config.hasConstrainToggle ) {
		attributes.isConstrained = {
			type: 'boolean',
			default: false,
		};
	}

	return attributes;
}

export const generateClassName = ( attributes, blockName, BLOCK_CONFIG ) => {
	const config = BLOCK_CONFIG[ blockName ] || {};
	const combinedTokens = [];

	if ( config.hasConstrainToggle && attributes.isConstrained ) {
		combinedTokens.push( 'fs-columns-constrained' );
	}

	for ( const classType of config.classOptions || [] ) {
		const classValue = attributes[ `${ classType }Classes` ] || [];
		combinedTokens.push( ...classValue );
	}

	// Add classes from dropdown
	const dropdownConfig = config.dropdown || {};
	const uniqueVal = attributes[ dropdownConfig.attributeKey ];
	if ( uniqueVal ) {
		combinedTokens.push( uniqueVal );
	}

	if ( config.hasWidthControls ) {
		for ( const key of Object.values( widthKeys ) ) {
			combinedTokens.push( attributes[ key ] );
		}
	}
	return combinedTokens.filter( Boolean ).join( ' ' );
};
