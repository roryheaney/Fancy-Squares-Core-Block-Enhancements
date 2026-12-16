// components/TokenFields.js
import { FormTokenField, Spinner } from '@wordpress/components';
import { useEffect, useState } from '@wordpress/element';
import {
	getDisplayValues,
	getValuesFromDisplay,
	getSuggestions,
} from '../utils/helpers';
import { loadClassOptionsMap } from '../config/class-options-map';

const TokenFields = ( {
	config,
	viewport,
	attributes,
	setAttributes,
	showValues,
} ) => {
	const [ classOptionsMap, setClassOptionsMap ] = useState( null );

	useEffect( () => {
		let isMounted = true;

		loadClassOptionsMap().then( ( loadedMap ) => {
			if ( isMounted ) {
				setClassOptionsMap( loadedMap );
			}
		} );

		return () => {
			isMounted = false;
		};
	}, [] );

	if ( ! classOptionsMap ) {
		return <Spinner />;
	}

	return (
		<>
			{ ( config.classOptions || [] ).map( ( classType ) => {
				const classKey = `${ classType }Classes`;
				const options = classOptionsMap[ classType ][ viewport ];
				if ( ! options.length ) {
					return null;
				}
				const isCurrent = ( token ) =>
					options.some( ( item ) => item.value === token );
				const suggestions = getSuggestions( options, showValues );
				const classValue = attributes[ classKey ].filter( isCurrent );
				const title = classType
					.replace( /([A-Z])/g, ' $1' )
					.replace( /^./, ( c ) => c.toUpperCase() );

				const onChange = ( newTokens ) => {
					const newValues = getValuesFromDisplay(
						newTokens,
						options,
						showValues
					);
					setAttributes( {
						[ classKey ]: [
							...attributes[ classKey ].filter(
								( token ) => ! isCurrent( token )
							),
							...newValues.filter( isCurrent ),
						],
					} );
				};

				return (
					<div key={ classType } style={ { marginBottom: '20px' } }>
						<FormTokenField
							key={ viewport }
							__experimentalValidateInput={ ( input ) =>
								suggestions.includes( input )
							}
							__nextHasNoMarginBottom
							__next40pxDefaultSize
							label={ `${ title } Classes` }
							value={ getDisplayValues(
								classValue,
								options,
								showValues
							) }
							suggestions={ suggestions }
							onChange={ onChange }
						/>
						<details style={ { marginTop: '5px' } }>
							<summary>{ `Available ${ title } Classes` }</summary>
							<ul
								style={ {
									fontSize: '12px',
									paddingLeft: '20px',
									margin: '5px 0',
								} }
							>
								{ options.map( ( item ) => (
									<li key={ item.value }>
										{ showValues ? item.value : item.label }
									</li>
								) ) }
							</ul>
						</details>
					</div>
				);
			} ) }
		</>
	);
};

export default TokenFields;
