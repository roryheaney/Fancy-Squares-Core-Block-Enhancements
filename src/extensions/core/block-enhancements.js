import { addFilter } from '@wordpress/hooks';
import { createHigherOrderComponent } from '@wordpress/compose';
import ColumnsListControl from '../../inspector-controls/columns-list-control.js';
import MediaControls from '../../inspector-controls/media-controls.js';
import ModalButtonControl from '../../inspector-controls/modal-button-control.js';
const withCustomAttributes = ( settings, name ) => {
	if ( ! settings?.attributes ) {
		return settings;
	}

	const nextAttributes = { ...settings.attributes };

	if ( name === 'core/columns' ) {
		nextAttributes.isList = {
			type: 'boolean',
			default: false,
		};
	}

	if (
		name === 'core/video' ||
		name === 'core/cover' ||
		name === 'core/image'
	) {
		if ( name === 'core/video' || name === 'core/cover' ) {
			nextAttributes.lazyLoadVideo = {
				type: 'boolean',
				default: false,
			};
		}
		if ( name === 'core/cover' || name === 'core/image' ) {
			nextAttributes.disableForcedLazyLoading = {
				type: 'boolean',
				default: false,
			};
		}
		if ( name === 'core/cover' ) {
			nextAttributes.prioritizePoster = {
				type: 'boolean',
				default: false,
			};
			nextAttributes.supportReducedMotion = {
				type: 'boolean',
				default: true,
			};
			nextAttributes.useEmbedBackground = {
				type: 'boolean',
				default: false,
			};
			nextAttributes.embedBackgroundUrl = {
				type: 'string',
				default: '',
			};
		}
		if ( name === 'core/video' ) {
			nextAttributes.useCustomPlayButton = {
				type: 'boolean',
				default: false,
			};
		}
	}

	if ( name === 'core/button' ) {
		nextAttributes.triggerModal = {
			type: 'boolean',
			default: false,
		};
		nextAttributes.modalId = {
			type: 'string',
			default: '',
		};
	}

	return {
		...settings,
		attributes: nextAttributes,
	};
};

addFilter(
	'blocks.registerBlockType',
	'fancy-squares-core-enhancements/add-custom-attributes',
	withCustomAttributes
);

const withInspectorControls = createHigherOrderComponent( ( BlockEdit ) => {
	return ( props ) => {
		const { name } = props;

		if ( name === 'core/columns' ) {
			return <ColumnsListControl BlockEdit={ BlockEdit } { ...props } />;
		}

		if ( [ 'core/video', 'core/cover', 'core/image' ].includes( name ) ) {
			return <MediaControls BlockEdit={ BlockEdit } { ...props } />;
		}

		if ( name === 'core/button' ) {
			return <ModalButtonControl BlockEdit={ BlockEdit } { ...props } />;
		}

		return <BlockEdit { ...props } />;
	};
}, 'withInspectorControls' );

addFilter(
	'editor.BlockEdit',
	'fancy-squares-core-enhancements/add-inspector-controls',
	withInspectorControls
);
