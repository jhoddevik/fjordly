import { tryggSti } from '../shared/trygg-sti.mjs';

const origin = 'http://localhost:5173';
const saker = [
	['https://evil.example', '/'],
	['//evil.example', '/'],
	['/\\evil.example', '/'],
	['/\t/evil.example', '/'],
	['/\n/evil.example', '/'],
	['/leirar', '/leirar'],
	['/leirar?x=1#topp', '/leirar?x=1#topp'],
	['http://localhost:5173/overnatting', '/overnatting'],
	['https://fjordly-git-cursor-fjordly-cms-nettside-6b95-tyde.vercel.app/leirar', '/'],
	['http://localhost:5173//evil.example', '/']
];

let feil = 0;
for (const [inn, venta] of saker) {
	const ut = tryggSti(inn, origin);
	if (ut !== venta) {
		feil += 1;
		console.error(`Feil: ${JSON.stringify(inn)} gav ${JSON.stringify(ut)}, venta ${JSON.stringify(venta)}`);
	}
}

const vercelOrigin = 'https://fjordly-git-cursor-fjordly-cms-nettside-6b95-tyde.vercel.app';
const vercelSti = tryggSti(`${vercelOrigin}/leirar`, vercelOrigin);
if (vercelSti !== '/leirar') {
	feil += 1;
	console.error(`Feil: same-origin preview-URL gav ${JSON.stringify(vercelSti)}`);
}

if (feil) {
	console.error(`${feil} sjekkar feila.`);
	process.exit(1);
}

console.log(`Alle ${saker.length + 1} stisjekkar gjekk gjennom.`);
