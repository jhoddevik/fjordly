import { getSanityClient } from '#lib/sanity/client';
import { dummyHytter, dummyLeirar, dummySettings } from '#lib/data/dummy';
import { opptattePeriodar, type OpptattOmfang, type OpptattPeriode } from '#lib/data/opptatt';
import { prisar as dummyPrisar, type Prislinje, type Prisnokkel } from '#lib/data/prisar';
import type { Hytte, Leir, Leirgruppe, SiteSettings } from './types';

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

function dagManad(fra: string, til: string): { dag: string; manad: string; framsidedato: string; framsidemanad: string } {
	const fraDag = Number(fra.slice(8));
	const tilDag = Number(til.slice(8));
	const manad = MANADER[Number(fra.slice(5, 7)) - 1] || '';
	const ar = fra.slice(0, 4);
	if (fra === til) {
		return { dag: `${fraDag}.`, manad: `${manad} ${ar}`, framsidedato: `${fraDag}.`, framsidemanad: manad };
	}
	return {
		dag: `${fraDag}.–${tilDag}.`,
		manad: `${manad} ${ar}`,
		framsidedato: `${fraDag}.–${tilDag}.`,
		framsidemanad: manad
	};
}

export async function loadSiteSettings(): Promise<{ settings: SiteSettings; example: boolean }> {
	const client = getSanityClient();
	if (!client) return { settings: dummySettings, example: true };
	try {
		const data = await client.fetch<Partial<SiteSettings> & { address?: { street?: string; postalCode?: string; city?: string } }>(
			`*[_type == "siteSettings"][0]{shortName, name, address, phone, email, owner, facebookUrl, giftUrl, privacyUrl, volunteerHref}`
		);
		if (!data?.name) return { settings: dummySettings, example: true };
		return {
			example: false,
			settings: {
				...dummySettings,
				...data,
				street: data.address?.street || dummySettings.street,
				postalCode: data.address?.postalCode || dummySettings.postalCode,
				city: data.address?.city || dummySettings.city
			}
		};
	} catch {
		return { settings: dummySettings, example: true };
	}
}

export async function loadLeirar(): Promise<{ items: Leir[]; example: boolean }> {
	const client = getSanityClient();
	if (!client) return { items: dummyLeirar, example: true };
	try {
		const rows = await client.fetch<
			Array<{
				_id: string;
				title?: string;
				gruppe?: Leirgruppe;
				startDate?: string;
				endDate?: string;
				kven?: string;
				externalRegistrationUrl?: string;
				knapp?: string;
				visPaFramsida?: boolean;
				datoTekst?: string;
				manadTekst?: string;
			}>
		>(
			`*[_type == "arrangement"] | order(startDate asc){
				_id, title, gruppe, startDate, endDate, kven, externalRegistrationUrl, knapp, visPaFramsida, datoTekst, manadTekst
			}`
		);
		if (!rows?.length) return { items: dummyLeirar, example: true };
		return {
			example: false,
			items: rows.map((row) => {
				const fra = (row.startDate || '').slice(0, 10);
				const til = (row.endDate || row.startDate || '').slice(0, 10);
				const dato = dagManad(fra, til);
				return {
					id: row._id,
					namn: row.title || 'Arrangement',
					gruppe: row.gruppe || 'vaksen',
					fra,
					til,
					dag: row.datoTekst || dato.dag,
					manad: row.manadTekst || dato.manad,
					kven: row.kven || '',
					url: row.externalRegistrationUrl || 'https://actasof.pameldinger.no/nb',
					knapp: row.knapp || 'Meld på',
					framsidedato: row.datoTekst || dato.framsidedato,
					framsidemanad: row.manadTekst || dato.framsidemanad,
					framme: row.visPaFramsida !== false
				};
			})
		};
	} catch {
		return { items: dummyLeirar, example: true };
	}
}

export async function loadHytter(): Promise<{ items: Hytte[]; example: boolean }> {
	const client = getSanityClient();
	if (!client) return { items: dummyHytter, example: true };
	try {
		const rows = await client.fetch<Array<{ _id: string; namn?: string; tekst?: string; senger?: string }>>(
			`*[_type == "hytte"] | order(namn asc){_id, namn, tekst, senger}`
		);
		if (!rows?.length) return { items: dummyHytter, example: true };
		return {
			example: false,
			items: rows.map((row) => ({
				id: row._id,
				namn: row.namn || 'Hytte',
				tekst: row.tekst || '',
				senger: row.senger?.trim() || '[TAL SENGER]'
			}))
		};
	} catch {
		return { items: dummyHytter, example: true };
	}
}

export async function loadOpptatt(): Promise<{ items: OpptattPeriode[]; example: boolean }> {
	const client = getSanityClient();
	if (!client) return { items: opptattePeriodar, example: true };
	try {
		const rows = await client.fetch<Array<{ fra?: string; til?: string; gjeld?: OpptattOmfang; merknad?: string }>>(
			`*[_type == "opptattPeriode"] | order(fra asc){fra, til, gjeld, merknad}`
		);
		if (!rows?.length) return { items: opptattePeriodar, example: true };
		return {
			example: false,
			items: rows
				.filter((row) => row.fra && row.til && row.gjeld)
				.map((row) => ({
					fra: row.fra as string,
					til: row.til as string,
					gjeld: row.gjeld as OpptattOmfang,
					merknad: row.merknad || ''
				}))
		};
	} catch {
		return { items: opptattePeriodar, example: true };
	}
}

export async function loadPrisar(): Promise<{ items: Prislinje[]; example: boolean }> {
	const client = getSanityClient();
	if (!client) return { items: dummyPrisar, example: true };
	try {
		const data = await client.fetch<{ hus?: number | null; seng?: number | null; mat?: number | null; vask?: number | null }>(
			`*[_type == "prisar"][0]{hus, seng, mat, vask}`
		);
		if (!data) return { items: dummyPrisar, example: true };
		const kroner = (nokkel: Prisnokkel) => (typeof data[nokkel] === 'number' ? data[nokkel] : null);
		return {
			example: false,
			items: dummyPrisar.map((linje) => ({ ...linje, kroner: kroner(linje.nokkel) ?? null }))
		};
	} catch {
		return { items: dummyPrisar, example: true };
	}
}
