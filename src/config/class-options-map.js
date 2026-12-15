import { RESPONSIVE_BREAKPOINT_KEYS } from './breakpoints';
import { filterTokenOptions } from './option-coverage.mjs';

let classOptionsMapPromise = null;

const getClassOptionsMap = ( optionsModule ) => ( {
	display: {
		options: filterTokenOptions(
			optionsModule.displayOptions,
			RESPONSIVE_BREAKPOINT_KEYS
		),
	},
	position: {
		options: filterTokenOptions(
			optionsModule.positionOptions,
			RESPONSIVE_BREAKPOINT_KEYS
		),
	},
	zindex: {
		options: filterTokenOptions(
			optionsModule.zindexOptions,
			RESPONSIVE_BREAKPOINT_KEYS
		),
	},
} );

export const loadClassOptionsMap = async () => {
	if ( ! classOptionsMapPromise ) {
		classOptionsMapPromise = import(
			'../../data/bootstrap-classes/index.js'
		).then( ( module ) => getClassOptionsMap( module ) );
	}

	return classOptionsMapPromise;
};
