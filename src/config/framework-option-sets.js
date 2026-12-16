import { frameworkOptionSets } from './generated/framework-tokens';
import { bleedCoverOptions as defaultBleedCoverOptions } from '../../data/utility-classes/bleed-cover-options';
import {
	alertOptions as defaultAlertOptions,
	borderOptions as defaultBorderOptions,
	borderRadiusOptions as defaultBorderRadiusOptions,
} from '../../data/utility-classes/classes';

const resolveOptionSet = ( key, defaults ) => {
	const selected = frameworkOptionSets[ key ]?.filter(
		( { value, label } ) =>
			typeof label === 'string' &&
			label.trim() &&
			defaults.some( ( option ) => option.value === value )
	);
	return selected?.length ? selected : defaults;
};

export const bleedCoverOptions = resolveOptionSet(
	'bleedCoverOptions',
	defaultBleedCoverOptions
);

export const alertOptions = resolveOptionSet(
	'alertOptions',
	defaultAlertOptions
);

export const borderOptions = resolveOptionSet(
	'borderOptions',
	defaultBorderOptions
);

export const borderRadiusOptions = resolveOptionSet(
	'borderRadiusOptions',
	defaultBorderRadiusOptions
);
