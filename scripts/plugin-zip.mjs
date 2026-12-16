import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import process from 'node:process';
import AdmZip from 'adm-zip';
import glob from 'fast-glob';

execSync( 'npm run build', {
	env: { ...process.env, NODE_ENV: 'production' },
	stdio: 'inherit',
} );

const { name, files } = JSON.parse( readFileSync( 'package.json', 'utf8' ) );
const zip = new AdmZip();

for ( const file of glob.sync( files ) ) {
	zip.addFile( `${ name }/${ file }`, readFileSync( file ) );
}

writeFileSync( `${ name }.zip`, zip.toBuffer() );
process.stdout.write(
	`Created ${ name }.zip with ${ zip.getEntryCount() } files.\n`
);
