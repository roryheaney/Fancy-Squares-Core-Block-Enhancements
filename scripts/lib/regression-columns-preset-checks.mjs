import fs from 'node:fs';
import path from 'node:path';

const readRequiredFile = ( root, relPath, addFailure, checkLabel ) => {
	const absPath = path.resolve( root, relPath );
	if ( ! fs.existsSync( absPath ) ) {
		addFailure( `${ relPath }: missing file for ${ checkLabel }` );
		return '';
	}

	return fs.readFileSync( absPath, 'utf8' );
};

const requireSnippets = ( relPath, content, requirements, addFailure ) => {
	for ( const requirement of requirements ) {
		if ( ! content.includes( requirement.snippet ) ) {
			addFailure( `${ relPath }: missing ${ requirement.description }` );
		}
	}
};

const runPresetHelperChecks = ( { root, addFailure } ) => {
	const helperPath = 'src/inspector-controls/columns-layout-presets.js';
	const helperContent = readRequiredFile(
		root,
		helperPath,
		addFailure,
		'columns layout preset checks'
	);

	if ( ! helperContent ) {
		return;
	}

	requireSnippets(
		helperPath,
		helperContent.replace( /\s+/g, ' ' ),
		[
			...[
				[ 'two', '1 mobile / 2 tablet and desktop', 6, 6 ],
				[ 'three', '1 mobile / 3 tablet and desktop', 4, 4 ],
				[ 'four', '1 mobile / 4 tablet and desktop', 3, 3 ],
				[ 'two-four', '1 mobile / 2 tablet / 4 desktop', 3, 6 ],
			].map( ( [ value, label, desktop, tablet ] ) => ( {
				description: value + ' preset widths',
				snippet: `value: '${ value }', label: '${ label }', desktop: ${ desktop }, tablet: ${ tablet },`,
			} ) ),
			{ description: 'extra theme widths', snippet: 'extraBreakpointKeys.map(' },
			{ description: 'clear all width keys', snippet: 'Object.values( widthKeys )' },
			{ description: 'desktop width', snippet: "fsWidth: widthClass( 'default', preset.desktop )" },
			{ description: 'tablet width', snippet: "widthClass( '@tablet', preset.tablet )" },
			{ description: 'mobile width', snippet: "fsWidthMobile: widthClass( '@mobile', 12 )" },
			{
				description: 'reset helper export',
				snippet: 'export const getColumnsLayoutResetAttributeUpdates',
			},
		],
		addFailure
	);
};

const runPresetUiChecks = ( { root, addFailure } ) => {
	const controlPath = 'src/inspector-controls/columns-layout-presets-control.js';
	const controlContent = readRequiredFile(
		root,
		controlPath,
		addFailure,
		'columns layout preset UI checks'
	);

	if ( controlContent ) {
		requireSnippets(
			controlPath,
			controlContent,
			[
				{
					description: 'preset helper import',
					snippet: "from './columns-layout-presets'",
				},
				{ description: 'panel title', snippet: 'Columns Layout Presets' },
				{
					description: 'admin help copy',
					snippet: 'Apply a responsive layout preset to the current child columns.',
				},
				{ description: 'explicit apply button', snippet: 'Apply layout preset' },
				{
					description: 'child column update call',
					snippet: 'updateBlockAttributes( childColumns, updates );',
				},
				{ description: 'success confirmation', snippet: 'Layout preset applied to' },
				{
					description: 'no child warning',
					snippet: 'No child columns were found. Add columns before applying a layout preset.',
				},
				{
					description: 'reset helper import',
					snippet: 'getColumnsLayoutResetAttributeUpdates',
				},
				{ description: 'reset button label', snippet: 'Reset columns' },
				{
					description: 'reset success confirmation',
					snippet: 'Width settings cleared on',
				},
			],
			addFailure
		);
	}

	const columnsControlPath = 'src/inspector-controls/columns-list-control.js';
	const columnsControlContent = readRequiredFile(
		root,
		columnsControlPath,
		addFailure,
		'columns layout preset integration checks'
	);

	if ( columnsControlContent ) {
		requireSnippets(
			columnsControlPath,
			columnsControlContent,
			[
				{
					description: 'preset control import',
					snippet: "import ColumnsLayoutPresetsControl from './columns-layout-presets-control';",
				},
				{
					description: 'preset control render',
					snippet: '<ColumnsLayoutPresetsControl clientId={ clientId } />',
				},
			],
			addFailure
		);
	}
};

const runPresetDocsChecks = ( { root, addFailure } ) => {
	const userGuidePath = 'docs/plugin/user-guide.md';
	const userGuideContent = readRequiredFile(
		root,
		userGuidePath,
		addFailure,
		'columns layout preset user docs checks'
	);

	if ( userGuideContent ) {
		requireSnippets(
			userGuidePath,
			userGuideContent,
			[
				{
					description: 'columns layout presets heading',
					snippet: '### Columns Layout Presets (`core/columns`)',
				},
				{
					description: 'one-time helper explanation',
					snippet:
						'Preset applications update child column Width Settings once.',
				},
				{
					description: '2-up preset docs',
					snippet: '`1 mobile / 2 tablet and desktop`',
				},
				{
					description: 'viewport inheritance docs',
					snippet: 'Tablet and Mobile inherit the default independently.',
				},
				{
					description: 'tablet and desktop preset docs',
					snippet: '`1 mobile / 2 tablet / 4 desktop`',
				},
				{
					description: 'reset docs',
					snippet: '**Reset columns** clears all custom widths',
				},
			],
			addFailure
		);
	}

	const developerGuidePath = 'docs/plugin/developer-guide.md';
	const developerGuideContent = readRequiredFile(
		root,
		developerGuidePath,
		addFailure,
		'columns layout preset developer docs checks'
	);

	if ( developerGuideContent ) {
		requireSnippets(
			developerGuidePath,
			developerGuideContent,
			[
				{
					description: 'preset UI source docs',
					snippet:
						'`src/inspector-controls/columns-layout-presets-control.js`',
				},
				{
					description: 'preset mapping source docs',
					snippet:
						'`src/inspector-controls/columns-layout-presets.js`',
				},
			],
			addFailure
		);
	}
};

export const runColumnsPresetChecks = ( { root, addFailure } ) => {
	runPresetHelperChecks( { root, addFailure } );
	runPresetUiChecks( { root, addFailure } );
	runPresetDocsChecks( { root, addFailure } );
};
