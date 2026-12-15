import { readFileSync } from 'node:fs';

const { version } = JSON.parse( readFileSync( 'package.json', 'utf8' ) );
const lock = JSON.parse( readFileSync( 'package-lock.json', 'utf8' ) );

if ( lock.version !== version || lock.packages[ '' ].version !== version ) {
	throw new Error( `Expected version ${ version } in package-lock.json.` );
}

for ( const [ file, pattern ] of [
	[ 'fancy-squares-core-enhancements.php', /^\s*\* Version:(.*)$/m ],
	[ 'readme.txt', /^Stable tag:(.*)$/m ],
	[ 'README.md', /^## Current Version\s+-\s+`([^`]+)`/m ],
] ) {
	const match = readFileSync( file, 'utf8' ).match( pattern );
	if ( ! match || match[ 1 ].trim() !== version ) {
		throw new Error( `Expected version ${ version } in ${ file }.` );
	}
}
