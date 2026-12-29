const MANADER = [
	'januar',
	'februar',
	'mars',
	'april',
	'mai',
	'juni',
	'juli',
	'august',
	'september',
	'oktober',
	'november',
	'desember'
];

function manadsnamn(iso: string): string {
	return MANADER[Number(iso.slice(5, 7)) - 1] || '';
}

function dagnummer(iso: string): number {
	return Number(iso.slice(8));
}

function klokkeDel(tid?: string | null): string {
	const treff = (tid || '').trim().match(/^(\d{1,2}):(\d{2})/);
	if (!treff) return '';
	return `${treff[1].padStart(2, '0')}.${treff[2]}`;
}

/** Tomt klokkeslett gjev ingen «kl.»-tekst. */
export function klokkeslettTekst(start?: string | null, slutt?: string | null): string {
	const fra = klokkeDel(start);
	const til = klokkeDel(slutt);
	if (fra && til && fra !== til) return `kl. ${fra}–${til}`;
	if (fra) return `kl. ${fra}`;
	if (til) return `kl. ${til}`;
	return '';
}

function medKlokke(tekst: string, klokke: string): string {
	return klokke ? `${tekst} ${klokke}` : tekst;
}

/** Vis arrangementsdato på nynorsk ut frå ISO-datofelt. */
export function dagManad(
	fra: string,
	til: string,
	startTime?: string | null,
	endTime?: string | null
): { dag: string; manad: string; framsidedato: string; framsidemanad: string } {
	const fraDag = dagnummer(fra);
	const tilDag = dagnummer(til);
	const fraManad = manadsnamn(fra);
	const tilManad = manadsnamn(til);
	const fraAr = fra.slice(0, 4);
	const tilAr = til.slice(0, 4);
	const klokke = klokkeslettTekst(startTime, endTime);

	if (fra === til) {
		return {
			dag: `${fraDag}.`,
			manad: medKlokke(`${fraManad} ${fraAr}`, klokke),
			framsidedato: `${fraDag}.`,
			framsidemanad: medKlokke(klokke ? `${fraManad} ${fraAr}` : fraManad, klokke)
		};
	}

	if (fra.slice(0, 7) === til.slice(0, 7)) {
		return {
			dag: `${fraDag}.–${tilDag}.`,
			manad: medKlokke(`${fraManad} ${fraAr}`, klokke),
			framsidedato: `${fraDag}.–${tilDag}.`,
			framsidemanad: medKlokke(klokke ? `${fraManad} ${fraAr}` : fraManad, klokke)
		};
	}

	if (fraAr === tilAr) {
		const intervall = `${fraDag}. ${fraManad}–${tilDag}. ${tilManad}`;
		return {
			dag: intervall,
			manad: medKlokke(fraAr, klokke),
			framsidedato: intervall,
			framsidemanad: medKlokke(fraAr, klokke)
		};
	}

	const intervall = `${fraDag}. ${fraManad} ${fraAr}–${tilDag}. ${tilManad} ${tilAr}`;
	return {
		dag: intervall,
		manad: klokke,
		framsidedato: intervall,
		framsidemanad: klokke
	};
}
