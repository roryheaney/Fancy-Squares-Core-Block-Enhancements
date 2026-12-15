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

const SHARED_SPACING_CONFIG = {
	allowedPaddingControls: ALL_SPACING_SIDES,
	allowedPositiveMarginControls: ALL_SPACING_SIDES,
};

const FS_SHARED_CLASS_OPTIONS = [ 'display', 'position', 'zindex' ];

const createFsSharedConfig = ( overrides = {} ) => ( {
	classOptions: [ ...FS_SHARED_CLASS_OPTIONS ],
	...SHARED_SPACING_CONFIG,
	...overrides,
} );

export const ALLOWED_BLOCKS = [
	'core/paragraph',
	'core/columns',
	'core/column',
	'core/cover',
	'core/group',
	'core/image',
];

export const BLOCK_CONFIG = {
	'core/paragraph': {
		allowedPaddingControls: [ 'top', 'bottom' ],
		allowedPositiveMarginControls: [ 'all', 'vertical' ],
		allowedNegativeMarginControls: EDGE_SPACING_SIDES,
	},
	'core/columns': {
		hasConstrainToggle: true,
	},
	'core/column': {
		hasWidthControls: true,
		allowedPaddingControls: ALL_SPACING_SIDES,
	},
	'core/cover': {
		dropdown: {
			attributeKey: 'customCoverClass',
			label: 'Modifier Classes',
			default: '',
			options: [
				{ label: 'None', value: '' },
				{ label: 'Featured', value: 'wp-block-cover--featured' },
			],
		},
	},
	'core/group': {
		allowedPositiveMarginControls: [ 'bottom' ],
	},
	'core/image': {
		allowedPaddingControls: ALL_SPACING_SIDES,
	},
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
