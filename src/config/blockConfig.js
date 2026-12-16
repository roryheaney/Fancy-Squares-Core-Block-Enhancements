import { frameworkBlockControls } from './generated/framework-tokens';
import { bleedCoverOptions } from './framework-option-sets';

const ALL_SPACING_SIDES = [
	'all',
	'horizontal',
	'vertical',
	'top',
	'right',
	'bottom',
	'left',
];
const EDGE_SPACING_SIDES = [ 'top', 'right', 'bottom', 'left' ];

const FS_SHARED_CLASS_OPTIONS = [ 'display', 'position', 'zindex' ];

const createFsSharedConfig = ( overrides = {} ) => ( {
	classOptions: [ ...FS_SHARED_CLASS_OPTIONS ],
	...overrides,
} );

const config = {
	'core/paragraph': {
		allowedNegativeMarginControls: EDGE_SPACING_SIDES,
	},
	'core/columns': {
		hasConstrainToggle: true,
	},
	'core/column': {
		hasWidthControls: true,
	},
	'core/cover': {
		dropdown: {
			attributeKey: 'customCoverClass',
			label: 'Modifier Classes',
			default: '',
			options: [
				{ label: 'None', value: '' },
				{ label: 'Featured', value: 'fs-cover-featured' },
				...bleedCoverOptions,
			],
		},
	},
	'fs-blocks/modal': {},
	'fs-blocks/tabs-interactive': createFsSharedConfig(),
	'fs-blocks/advanced-dropdown': createFsSharedConfig(),
	'fs-blocks/accordion-interactive': createFsSharedConfig(),
	'fs-blocks/content-showcase': createFsSharedConfig(),
	'fs-blocks/showcase-gallery': createFsSharedConfig(),
	'fs-blocks/carousel': createFsSharedConfig(),
	'fs-blocks/alert': createFsSharedConfig(),
	'fs-blocks/index-block': createFsSharedConfig( {
		allowedNegativeMarginControls: EDGE_SPACING_SIDES,
	} ),
	'fs-blocks/content-wrapper': createFsSharedConfig( {
		allowedNegativeMarginControls: ALL_SPACING_SIDES,
	} ),
};

for ( const [ slug, groups ] of Object.entries( frameworkBlockControls ) ) {
	const name =
		'fs-blocks/' + slug in config ? 'fs-blocks/' + slug : 'core/' + slug;
	const block = config[ name ] || {};
	config[ name ] = {
		...block,
		classOptions: [
			...new Set( [ ...( block.classOptions || [] ), ...groups ] ),
		],
	};
}

export const BLOCK_CONFIG = config;
export const ALLOWED_BLOCKS = Object.keys( config ).filter( ( name ) =>
	name.startsWith( 'core/' )
);
