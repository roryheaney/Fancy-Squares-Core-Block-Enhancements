import { extraBreakpointKeys } from '../config/generated/framework-tokens';

export const widthKeys = {
	default: 'fsWidth',
	'@tablet': 'fsWidthTablet',
	'@mobile': 'fsWidthMobile',
	...Object.fromEntries(
		extraBreakpointKeys.map( ( key ) => [ '@' + key, 'fsWidth_' + key ] )
	),
};

export const widthClass = ( viewport, count ) =>
	'fs-column-width-' +
	( viewport === 'default' ? '' : viewport.slice( 1 ) + '-' ) +
	count;

export const COLUMN_LAYOUT_PRESETS = [
	{
		value: 'two',
		label: '1 mobile / 2 tablet and desktop',
		desktop: 6,
		tablet: 6,
	},
	{
		value: 'three',
		label: '1 mobile / 3 tablet and desktop',
		desktop: 4,
		tablet: 4,
	},
	{
		value: 'four',
		label: '1 mobile / 4 tablet and desktop',
		desktop: 3,
		tablet: 3,
	},
	{
		value: 'two-four',
		label: '1 mobile / 2 tablet / 4 desktop',
		desktop: 3,
		tablet: 6,
	},
];

export const getColumnsLayoutPreset = ( value ) =>
	COLUMN_LAYOUT_PRESETS.find( ( preset ) => preset.value === value );

export const getColumnsLayoutResetAttributeUpdates = () =>
	Object.fromEntries(
		Object.values( widthKeys ).map( ( key ) => [ key, '' ] )
	);

export const getColumnsLayoutPresetAttributeUpdates = ( value ) => {
	const preset = getColumnsLayoutPreset( value );
	return {
		...getColumnsLayoutResetAttributeUpdates(),
		fsWidth: widthClass( 'default', preset.desktop ),
		fsWidthTablet:
			preset.tablet === preset.desktop
				? ''
				: widthClass( '@tablet', preset.tablet ),
		fsWidthMobile: widthClass( '@mobile', 12 ),
	};
};
