import { tryggLenkje } from '../shared/trygg-lenkje.mjs';

const saker = [
	['javascript:alert(1)', null],
	['data:text/html,hei', null],
	['vbscript:msgbox(1)', null],
	['//evil.example', null],
	['/\\evil.example', null],
	['/leirar\n', null],
	['/leirar', '/leirar'],
	['https://example.com', 'https://example.com'],
	['http://example.com', 'http://example.com'],
	['mailto:fjordly@normisjon.no', 'mailto:fjordly@normisjon.no'],
	['mailto:', 'mailto:'],
	['tel:57853225', 'tel:57853225'],
	['tel:', 'tel:'],
	['  /overnatting  ', '/overnatting'],
	['ftp://example.com', null],
	['leirar', null],
	[`javascript:${String.fromCodePoint(0xe0001)}alert(1)`, null]
];

let feil = 0;
for (const [inn, venta] of saker) {
	const ut = tryggLenkje(inn);
	if (ut !== venta) {
		feil += 1;
		console.error(`Feil: ${JSON.stringify(inn)} gav ${JSON.stringify(ut)}, venta ${JSON.stringify(venta)}`);
	}
}

if (feil) {
	console.error(`${feil} sjekkar feila.`);
	process.exit(1);
}

console.log(`Alle ${saker.length} lenkjesjekkar gjekk gjennom.`);
