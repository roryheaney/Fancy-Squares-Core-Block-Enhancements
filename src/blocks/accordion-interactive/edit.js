import BlockEdit from '../../components/BlockEdit';
import {
	useBlockProps,
	useInnerBlocksProps,
	InspectorControls,
	InnerBlocks,
	store as blockEditorStore,
} from '@wordpress/block-editor';
import { PanelBody, ToggleControl } from '@wordpress/components';
import { useEffect, useMemo, useRef } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { useSelect } from '@wordpress/data';

import { generateClassName } from '../../utils/helpers';
import { useEnsureUniqueAttributeId } from '../../utils/block-id';
import { useSyncGeneratedClasses } from '../../utils/use-sync-generated-classes';
import { BLOCK_CONFIG } from '../../config/blockConfig';

export default function Edit( props ) {
	const { clientId, attributes, setAttributes, name } = props;
	const {
		activeItem,
		activeItems,
		allowMultipleOpen,
		openFirstItem,
		additionalClasses,
	} = attributes;

	const { childBlocks } = useSelect(
		( select ) => ( {
			childBlocks: select( blockEditorStore ).getBlocks( clientId ),
		} ),
		[ clientId ]
	);

	const items = useMemo(
		() =>
			childBlocks.map( ( block ) => ( {
				clientId: block.clientId,
				itemId: block.attributes.itemId || block.clientId,
			} ) ),
		[ childBlocks ]
	);

	useEnsureUniqueAttributeId( {
		clientId,
		blockName: 'fs-blocks/accordion-interactive',
		attributeKey: 'blockId',
		setAttributes,
	} );

	// Reset activeItem on initial mount (page load), but allow changes during session
	const hasInitializedRef = useRef( false );
	useEffect( () => {
		if ( items.length === 0 ) {
			if ( activeItem || activeItems.length ) {
				setAttributes( { activeItem: '', activeItems: [] } );
			}
			return;
		}

		// Only reset on initial mount
		if ( ! hasInitializedRef.current ) {
			hasInitializedRef.current = true;
			// Reset based on openFirstItem setting
			const shouldOpenFirst = openFirstItem && items.length > 0;
			const targetActiveItem = shouldOpenFirst ? items[ 0 ].itemId : '';

			setAttributes( {
				activeItem: allowMultipleOpen ? '' : targetActiveItem,
				activeItems:
					allowMultipleOpen && targetActiveItem
						? [ targetActiveItem ]
						: [],
			} );
		} else {
			// After initialization, validate activeItem still exists
			const itemExists = items.some(
				( item ) => item.itemId === activeItem
			);
			if ( activeItem && ! itemExists ) {
				setAttributes( { activeItem: '' } );
			}
			const validActiveItems = activeItems.filter( ( id ) =>
				items.some( ( item ) => item.itemId === id )
			);
			if ( validActiveItems.length !== activeItems.length ) {
				setAttributes( { activeItems: validActiveItems } );
			}
		}
	}, [
		activeItem,
		activeItems,
		allowMultipleOpen,
		openFirstItem,
		setAttributes,
		items,
	] );

	// Sync generated classes to additionalClasses for frontend rendering
	const generatedClassName = useMemo(
		() => generateClassName( attributes, name, BLOCK_CONFIG ),
		[ attributes, name ]
	);
	useSyncGeneratedClasses( {
		additionalClasses,
		generatedClassName,
		setAttributes,
	} );

	const blockProps = useBlockProps( {
		className: [ 'fs-accordion', generatedClassName ]
			.filter( Boolean )
			.join( ' ' ),
	} );

	const innerBlocksProps = useInnerBlocksProps(
		{},
		{
			allowedBlocks: [ 'fs-blocks/accordion-item-interactive' ],
			template: [ [ 'fs-blocks/accordion-item-interactive', {} ] ],
			renderAppender: InnerBlocks.ButtonBlockAppender,
		}
	);

	return (
		<>
			<BlockEdit { ...props } />
			<InspectorControls>
				<PanelBody
					title={ __(
						'Accordion Settings',
						'fancy-squares-core-enhancements'
					) }
					initialOpen={ true }
				>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __(
							'Allow multiple items open',
							'fancy-squares-core-enhancements'
						) }
						help={ __(
							'Opening an item will not close other items. Click an open item to close it.',
							'fancy-squares-core-enhancements'
						) }
						checked={ allowMultipleOpen }
						onChange={ ( value ) => {
							const retainedItem = value
								? activeItem
								: items.find( ( item ) =>
										activeItems.includes( item.itemId )
								  )?.itemId || '';
							setAttributes( {
								allowMultipleOpen: value,
								activeItem: value ? '' : retainedItem,
								activeItems:
									value && retainedItem
										? [ retainedItem ]
										: [],
							} );
						} }
					/>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __(
							'Open First Item',
							'fancy-squares-core-enhancements'
						) }
						help={ __(
							'Automatically open the first accordion item on page load.',
							'fancy-squares-core-enhancements'
						) }
						checked={ openFirstItem }
						onChange={ ( value ) =>
							setAttributes( { openFirstItem: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...blockProps }>
				<div { ...innerBlocksProps } />
			</div>
		</>
	);
}
