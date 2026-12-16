import {
	InspectorControls,
	RichText,
	useBlockProps,
} from '@wordpress/block-editor';
import { PanelBody, SelectControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { useMemo } from '@wordpress/element';

import { alertOptions } from '../../config/framework-option-sets';
import BlockEdit from '../../components/BlockEdit';
import { generateClassName } from '../../utils/helpers';
import { useSyncGeneratedClasses } from '../../utils/use-sync-generated-classes';
import { BLOCK_CONFIG } from '../../config/blockConfig';

const ALERT_STYLE_OPTIONS = [
	{ label: __( 'Default', 'fancy-squares-core-enhancements' ), value: '' },
	...alertOptions,
];

export default function Edit( props ) {
	const { attributes, setAttributes, name } = props;
	const {
		alertStyle = '',
		alertContent = '',
		additionalClasses,
	} = attributes;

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
		className: [
			'wp-block-fs-blocks-alert',
			'fs-alert',
			alertStyle,
			generatedClassName,
		]
			.filter( Boolean )
			.join( ' ' ),
		role: 'alert',
	} );

	return (
		<>
			<BlockEdit { ...props } />
			<InspectorControls>
				<PanelBody
					title={ __(
						'Alert Settings',
						'fancy-squares-core-enhancements'
					) }
					initialOpen={ false }
				>
					<SelectControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						label={ __(
							'Alert Style',
							'fancy-squares-core-enhancements'
						) }
						value={ alertStyle }
						options={ ALERT_STYLE_OPTIONS }
						onChange={ ( value ) =>
							setAttributes( { alertStyle: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...blockProps }>
				<RichText
					tagName="p"
					value={ alertContent }
					onChange={ ( value ) =>
						setAttributes( { alertContent: value } )
					}
					placeholder={ __(
						'Alert message here',
						'fancy-squares-core-enhancements'
					) }
				/>
			</div>
		</>
	);
}
