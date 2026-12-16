// components/BlockEdit.js
import { useSelect } from '@wordpress/data';
import {
	InspectorControls,
	store as blockEditorStore,
} from '@wordpress/block-editor';
import { PanelBody, SelectControl, ToggleControl } from '@wordpress/components';
import { useState } from '@wordpress/element';

import TokenFields from './TokenFields';
import WidthControls from './WidthControls';
import SpacingControls from './SpacingControls';
import { BLOCK_CONFIG } from '../config/blockConfig';

const BlockEdit = ( props ) => {
	const { attributes, setAttributes, name, clientId } = props;
	const [ showValues, setShowValues ] = useState( false );

	const state = useSelect(
		( select ) =>
			select( blockEditorStore ).getSelectedBlockStyleState( clientId ),
		[ clientId ]
	);
	const isBase = state.viewport === 'default';
	if ( state.pseudo !== 'default' ) {
		return null;
	}
	const config = BLOCK_CONFIG[ name ] || {};
	const dropdownConfig = config.dropdown || {};
	const hasClassOptions =
		Array.isArray( config.classOptions ) && config.classOptions.length > 0;
	const showNegativeMarginControls = Array.isArray(
		config.allowedNegativeMarginControls
	);
	const uniqueDropdownValue = attributes[ dropdownConfig.attributeKey ];
	return (
		<InspectorControls group={ isBase ? 'default' : 'style-state' }>
			{ hasClassOptions && (
				<PanelBody
					title={
						<span className="fs-panel-title">
							Utility classes
							{ config.classOptions.some( ( classType ) => {
								const classKey = `${ classType }Classes`;
								return (
									Array.isArray( attributes[ classKey ] ) &&
									attributes[ classKey ].length > 0
								);
							} ) && (
								<span
									className="fs-panel-indicator"
									aria-hidden="true"
								/>
							) }
						</span>
					}
					initialOpen={ false }
				>
					<ToggleControl
						__nextHasNoMarginBottom
						label="Show Values"
						checked={ showValues }
						onChange={ setShowValues }
						help="Display class names instead of labels."
						style={ { marginBottom: '20px' } }
					/>
					<TokenFields
						viewport={ state.viewport }
						config={ config }
						attributes={ attributes }
						setAttributes={ setAttributes }
						showValues={ showValues }
					/>
				</PanelBody>
			) }
			{ isBase && dropdownConfig.attributeKey && (
				<PanelBody
					title={
						<span className="fs-panel-title">
							Block Specific Classes
							{ uniqueDropdownValue && (
								<span
									className="fs-panel-indicator"
									aria-hidden="true"
								/>
							) }
						</span>
					}
					initialOpen={ false }
				>
					<SelectControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						label={ dropdownConfig.label }
						value={ uniqueDropdownValue }
						options={ dropdownConfig.options }
						onChange={ ( newVal ) =>
							setAttributes( {
								[ dropdownConfig.attributeKey ]: newVal,
							} )
						}
					/>
				</PanelBody>
			) }
			{ isBase && config.hasConstrainToggle && (
				<PanelBody
					title={
						<span className="fs-panel-title">
							Layout
							{ attributes.isConstrained && (
								<span
									className="fs-panel-indicator"
									aria-hidden="true"
								/>
							) }
						</span>
					}
					initialOpen={ false }
				>
					<ToggleControl
						__nextHasNoMarginBottom
						label="Constrain width"
						checked={ attributes.isConstrained }
						onChange={ () =>
							setAttributes( {
								isConstrained: ! attributes.isConstrained,
							} )
						}
						help="Limit columns max width in a full width container. This will automatically center the block."
					/>
				</PanelBody>
			) }
			{ config.hasWidthControls && (
				<WidthControls
					attributes={ attributes }
					setAttributes={ setAttributes }
					viewport={ state.viewport }
				/>
			) }
			{ showNegativeMarginControls && (
				<SpacingControls
					state={ state }
					attributes={ attributes }
					setAttributes={ setAttributes }
					allowedControls={ config.allowedNegativeMarginControls }
				/>
			) }
		</InspectorControls>
	);
};

export default BlockEdit;
