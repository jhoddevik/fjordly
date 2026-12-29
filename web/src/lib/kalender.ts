import { stegaClean } from '@sanity/client/stega';
import type { Leigeval, OpptattOmfang, OpptattPeriode } from '#lib/data/opptatt';
import { prisTekst, type Prislinje } from '#lib/data/prisar';

export const MANADER = [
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

export const VEKEDAGAR = ['ma', 'ti', 'on', 'to', 'fr', 'la', 'sø'];

export type Dagstatus = 'ledig' | 'opptatt' | 'delvis';

export function isoDag(ar: number, manad: number, dag: number): string {
	return `${ar}-${String(manad + 1).padStart(2, '0')}-${String(dag).padStart(2, '0')}`;
}

function dekkjer(periode: OpptattPeriode, dag: string): boolean {
	const fra = stegaClean(periode.fra);
	const til = stegaClean(periode.til);
	return dag >= fra && dag <= til;
}

function overlappar(aFra: string, aTil: string, bFra: string, bTil: string): boolean {
	return aFra <= bTil && aTil >= bFra;
}

function treff(omfang: OpptattOmfang, kva: Leigeval): 'ingen' | 'delvis' | 'full' {
	const reinOmfang = stegaClean(omfang);
	if (reinOmfang === 'begge') return 'full';
	if (kva === 'Hus og hytter') return 'delvis';
	if (kva === 'Hovudhuset' && reinOmfang === 'hovudhus') return 'full';
	if (kva === 'Hyttene' && reinOmfang === 'hytter') return 'full';
	return 'ingen';
}

export function dagstatus(dag: string, kva: Leigeval, periodar: OpptattPeriode[]): Dagstatus {
	let delvis = false;
	for (const periode of periodar) {
		if (!dekkjer(periode, dag)) continue;
		const treffet = treff(periode.gjeld, kva);
		if (treffet === 'full') return 'opptatt';
		if (treffet === 'delvis') delvis = true;
	}
	return delvis ? 'delvis' : 'ledig';
}

export function kryssarOpptatt(
	fra: string,
	til: string,
	kva: Leigeval,
	periodar: OpptattPeriode[]
): boolean {
	return periodar.some((periode) => {
		if (!overlappar(fra, til, stegaClean(periode.fra), stegaClean(periode.til))) return false;
		return treff(periode.gjeld, kva) !== 'ingen';
	});
}

export function dagtal(fra: string, til: string): number {
	const start = Date.UTC(+fra.slice(0, 4), +fra.slice(5, 7) - 1, +fra.slice(8));
	const slutt = Date.UTC(+til.slice(0, 4), +til.slice(5, 7) - 1, +til.slice(8));
	return Math.round((slutt - start) / 864e5);
}

export function manadstart(ar: number, manad: number): number {
	return (new Date(Date.UTC(ar, manad, 1)).getUTCDay() + 6) % 7;
}

export function dagarIManad(ar: number, manad: number): number {
	return new Date(Date.UTC(ar, manad + 1, 0)).getUTCDate();
}

export function flyttManad(ar: number, manad: number, steg: number): { ar: number; manad: number } {
	const dato = new Date(Date.UTC(ar, manad + steg, 1));
	return { ar: dato.getUTCFullYear(), manad: dato.getUTCMonth() };
}

function fleirtal(tal: number, eintal: string, fleire: string): string {
	return `${tal} ${tal === 1 ? eintal : fleire}`;
}

function datoTekst(iso: string): string {
	return `${Number(iso.slice(8))} . ${MANADER[Number(iso.slice(5, 7)) - 1]}`.replace(' . ', '. ');
}

export function periodeTekst(fra: string | null, til: string | null): string {
	if (!fra) return 'Vel ein dato';
	const slutt = til || fra;
	if (slutt === fra) return datoTekst(fra);
	if (fra.slice(0, 7) === slutt.slice(0, 7)) {
		return `${Number(fra.slice(8))}.–${datoTekst(slutt)}`;
	}
	return `${datoTekst(fra)} – ${datoTekst(slutt)}`;
}

export type Overslaglinje = {
	namn: string;
	rekn: string;
	sum: string;
};

export function overslag(input: {
	fra: string | null;
	til: string | null;
	kva: Leigeval;
	mat: string;
	tal: number;
	prisar: Prislinje[];
}): {
	klar: boolean;
	nar: string;
	kort: string;
	linjer: Overslaglinje[];
	sum: string;
} {
	const { fra, kva, mat, tal, prisar } = input;
	const til = input.til || fra;
	const netter = fra && til ? dagtal(fra, til) : 0;
	const dagar = netter + 1;
	const klar = Boolean(fra && (netter > 0 || kva === 'Hovudhuset'));
	const pris = (nokkel: Prislinje['nokkel']) => prisar.find((linje) => linje.nokkel === nokkel)?.kroner ?? null;

	const post: Array<{ namn: string; rekn: string; kroner: number | null; mengd: number }> = [];
	if (kva !== 'Hyttene') {
		post.push({ namn: 'Hovudhuset', rekn: fleirtal(dagar, 'dag', 'dagar'), kroner: pris('hus'), mengd: dagar });
	}
	if (kva !== 'Hovudhuset') {
		post.push({
			namn: 'Overnatting',
			rekn: `${fleirtal(tal, 'person', 'personar')}, ${fleirtal(netter, 'natt', 'netter')}`,
			kroner: pris('seng'),
			mengd: tal * netter
		});
	}
	if (mat === 'De lagar maten') {
		post.push({
			namn: 'Mat frå kjøkenet',
			rekn: `${fleirtal(tal, 'person', 'personar')}, ${fleirtal(dagar, 'dag', 'dagar')}`,
			kroner: pris('mat'),
			mengd: tal * dagar
		});
	}
	post.push({ namn: 'Sluttreingjering', rekn: 'fast sum', kroner: pris('vask'), mengd: 1 });

	const alleHarPris = post.every((linje) => linje.kroner != null);
	const sumTal = post.reduce((sum, linje) => sum + (linje.kroner || 0) * linje.mengd, 0);

	return {
		klar,
		nar: periodeTekst(fra, input.til),
		kort: !fra
			? 'Trykk på dagen de kjem, og så på dagen de reiser.'
			: !klar
				? 'Trykk på dagen de reiser.'
				: `${kva}, ${fleirtal(tal, 'person', 'personar')}`,
		linjer: post.map((linje) => ({
			namn: linje.namn,
			rekn: linje.rekn,
			sum: linje.kroner == null ? '[PRIS]' : prisTekst(linje.kroner * linje.mengd)
		})),
		sum: alleHarPris ? prisTekst(sumTal) : '[SUM]'
	};
}

export function dagEtikett(dag: number, manad: number, status: Dagstatus): string {
	const namn = `${dag}. ${MANADER[manad]}`;
	if (status === 'delvis') return `${namn}, berre hyttene er ledige`;
	return `${namn}, ${status}`;
}
