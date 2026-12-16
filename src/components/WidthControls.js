import { useState } from '@wordpress/element';
import {
	extraBreakpointKeys,
	frameworkTokens,
} from '../config/generated/framework-tokens';
import { PanelBody, RangeControl, SelectControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import {
	widthClass,
	widthKeys,
} from '../inspector-controls/columns-layout-presets';

export default function WidthControls( {
	attributes,
	setAttributes,
	viewport,
} ) {
	const [ breakpoint, setBreakpoint ] = useState( 'default' );
	const active = viewport === 'default' ? breakpoint : viewport;
	const key = widthKeys[ active ];
	const value = attributes[ key ];
	return (
		<PanelBody
			title={ __( 'Width Settings', 'fancy-squares-core-enhancements' ) }
		>
			{ viewport === 'default' && extraBreakpointKeys.length > 0 && (
				<SelectControl
					__next40pxDefaultSize
					__nextHasNoMarginBottom
					label={ __(
						'Width breakpoint',
						'fancy-squares-core-enhancements'
					) }
					value={ breakpoint }
					onChange={ setBreakpoint }
					options={ [
						{
							label: __(
								'Default',
								'fancy-squares-core-enhancements'
							),
							value: 'default',
						},
						...extraBreakpointKeys.map( ( name ) => ( {
							label:
								name +
								' (' +
								frameworkTokens.gridBreakpoints[ name ] +
								'+)',
							value: '@' + name,
						} ) ),
					] }
				/>
			) }
			<RangeControl
				key={ active }
				__next40pxDefaultSize
				__nextHasNoMarginBottom
				label={ __(
					'Column width (out of 12)',
					'fancy-squares-core-enhancements'
				) }
				value={ value ? Number( value.split( '-' ).pop() ) : 0 }
				min={ 0 }
				max={ 12 }
				help={ __(
					'Choose 0 to clear this width and inherit the default layout.',
					'fancy-squares-core-enhancements'
				) }
				onChange={ ( count ) =>
					setAttributes( {
						[ key ]: count ? widthClass( active, count ) : '',
					} )
				}
			/>
		</PanelBody>
	);
}
