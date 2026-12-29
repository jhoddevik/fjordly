import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';

const source = 'web/.vercel/output';
const dest = '.vercel/output';

if (!existsSync(source)) {
	if (process.env.VERCEL) {
		console.error(`Vercel build is missing ${source}`);
		process.exit(1);
	}
	process.exit(0);
}

rmSync(dest, { recursive: true, force: true });
mkdirSync('.vercel', { recursive: true });
cpSync(source, dest, { recursive: true, verbatimSymlinks: true });
console.log(`Copied ${source} to ${dest}`);
