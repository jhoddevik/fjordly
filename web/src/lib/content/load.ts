import { getSanityClient } from '#lib/sanity/client';
import { reinStyreverdiar } from '#lib/sanity/stega';
import { tryggLenkje } from '#lib/tryggLenkje';
import { dummyHytter, dummyLeirar, dummySettings } from '#lib/data/dummy';
import { dummyNavigasjon } from '#lib/data/navigasjon';
import { dummySide } from '#lib/data/sider';
import { opptattePeriodar, type OpptattOmfang, type OpptattPeriode } from '#lib/data/opptatt';
import { prisar as dummyPrisar, type Prislinje, type Prisnokkel } from '#lib/data/prisar';
import type { Hytte, Leir, Leirgruppe, Navigasjon, Side, SiteSettings } from './types';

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

const SIDE_PROJEKSJON = `{
	_id,
	tittel,
	"slug": slug.current,
	seksjoner[]{
		...,
		bilete{sti, alt, "url": bilete.asset->url, bilete},
		vegar[]{..., bilete{sti, alt, "url": bilete.asset->url, bilete}, lenkje},
		knappar,
		knapp,
		lenkje
	}
}`;

const SIDE_QUERY = `*[_type == "side" && slug.current == $slug][0]${SIDE_PROJEKSJON}`;

// Demosida kan liggje som utkast utan slug dersom Studio opna eit tomt dokument.
const DEMO_QUERY = `*[_type == "side" && (slug.current == "demo" || _id in ["side-demo", "drafts.side-demo"])] | order(count(seksjoner) desc)[0]${SIDE_PROJEKSJON}`;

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

export async function loadSiteSettings(
	preview = false,
	stega = preview
): Promise<{ settings: SiteSettings; example: boolean }> {
	const client = getSanityClient(preview, stega);
	if (!client) return { settings: dummySettings, example: true };
	try {
		const data = await client.fetch<
			Partial<SiteSettings> & { address?: { street?: string; postalCode?: string; city?: string } }
		>(
			`*[_type == "siteSettings"][0]{shortName, name, address, phone, email, owner, facebookUrl, giftUrl, privacyUrl, volunteerHref, orgNr, vipps, tilkomst, tilrettelegging, batar, bubil}`
		);
		if (!data?.name) return { settings: dummySettings, example: true };
		const rein = reinStyreverdiar(data);
		return {
			example: false,
			settings: {
				...dummySettings,
				...rein,
				street: rein.address?.street || dummySettings.street,
				postalCode: rein.address?.postalCode || dummySettings.postalCode,
				city: rein.address?.city || dummySettings.city,
				phone: rein.phone || dummySettings.phone,
				email: rein.email || dummySettings.email,
				facebookUrl: rein.facebookUrl ? tryggLenkje(rein.facebookUrl) || '' : dummySettings.facebookUrl,
				giftUrl: rein.giftUrl ? tryggLenkje(rein.giftUrl) || '' : dummySettings.giftUrl,
				privacyUrl: rein.privacyUrl ? tryggLenkje(rein.privacyUrl) || '' : dummySettings.privacyUrl,
				volunteerHref: rein.volunteerHref ? tryggLenkje(rein.volunteerHref) || '' : dummySettings.volunteerHref
			}
		};
	} catch {
		return { settings: dummySettings, example: true };
	}
}

export async function loadNavigasjon(
	preview = false,
	stega = preview
): Promise<{ navigasjon: Navigasjon; example: boolean }> {
	const client = getSanityClient(preview, stega);
	if (!client) return { navigasjon: dummyNavigasjon, example: true };
	try {
		const data = await client.fetch<Navigasjon | null>(
			`*[_type == "navigasjon"][0]{hovudmeny[]{tekst, href, knapp}, botnlenkjer[]{tekst, href, knapp}}`
		);
		if (!data?.hovudmeny?.length) return { navigasjon: dummyNavigasjon, example: true };
		const rein = reinStyreverdiar(data);
		const footerFallback = !rein.botnlenkjer?.length;
		return {
			example: footerFallback,
			navigasjon: {
				hovudmeny: rein.hovudmeny.map((lenkje) => ({ ...lenkje, href: tryggLenkje(lenkje.href) || '' })),
				botnlenkjer: (footerFallback ? dummyNavigasjon.botnlenkjer : rein.botnlenkjer).map((lenkje) => ({
					...lenkje,
					href: tryggLenkje(lenkje.href) || ''
				}))
			}
		};
	} catch {
		return { navigasjon: dummyNavigasjon, example: true };
	}
}

export async function loadSide(
	slug: string,
	preview = false,
	stega = preview
): Promise<{ side: Side | null; example: boolean }> {
	// Demosida ligg berre som utkast. Publisert lasting skal ikkje falle tilbake til dømeinnhald.
	if (slug === 'demo' && !preview) return { side: null, example: false };
	const fallback = slug === 'demo' ? null : dummySide(slug);
	const client = getSanityClient(preview, stega);
	if (!client) return { side: fallback, example: Boolean(fallback) };
	try {
		const data = await client.fetch<Side | null>(slug === 'demo' ? DEMO_QUERY : SIDE_QUERY, { slug });
		if (!data?.seksjoner?.length) return { side: fallback, example: Boolean(fallback) };
		return { side: reinStyreverdiar(data), example: false };
	} catch {
		return { side: fallback, example: Boolean(fallback) };
	}
}

export async function loadLeirar(
	preview = false,
	stega = preview
): Promise<{ items: Leir[]; example: boolean }> {
	const client = getSanityClient(preview, stega);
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
			items: reinStyreverdiar(rows).map((row) => {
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
					url: tryggLenkje(row.externalRegistrationUrl) || tryggLenkje('https://actasof.pameldinger.no/nb') || '',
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

export async function loadHytter(
	preview = false,
	stega = preview
): Promise<{ items: Hytte[]; example: boolean }> {
	const client = getSanityClient(preview, stega);
	if (!client) return { items: dummyHytter, example: true };
	try {
		const rows = await client.fetch<Array<{ _id: string; namn?: string; tekst?: string; senger?: string }>>(
			`*[_type == "hytte"] | order(namn asc){_id, namn, tekst, senger}`
		);
		if (!rows?.length) return { items: dummyHytter, example: true };
		return {
			example: false,
			items: reinStyreverdiar(rows).map((row) => ({
				id: row._id,
				namn: row.namn || 'Hytte',
				tekst: row.tekst || '',
				senger: '[TAL SENGER]'
			}))
		};
	} catch {
		return { items: dummyHytter, example: true };
	}
}

export async function loadOpptatt(
	preview = false,
	stega = preview
): Promise<{ items: OpptattPeriode[]; example: boolean }> {
	const client = getSanityClient(preview, stega);
	if (!client) return { items: opptattePeriodar, example: true };
	try {
		const rows = await client.fetch<Array<{ fra?: string; til?: string; gjeld?: OpptattOmfang; merknad?: string }>>(
			`*[_type == "opptattPeriode"] | order(fra asc){fra, til, gjeld, merknad}`
		);
		if (!rows?.length) return { items: opptattePeriodar, example: true };
		return {
			example: false,
			items: reinStyreverdiar(rows)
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

export async function loadPrisar(
	preview = false,
	stega = preview
): Promise<{ items: Prislinje[]; example: boolean }> {
	const client = getSanityClient(preview, stega);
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

export async function loadSideramme(preview = false, stega = preview) {
	const [settings, navigasjon, leirar, hytter, opptatt, prisar] = await Promise.all([
		loadSiteSettings(preview, stega),
		loadNavigasjon(preview, stega),
		loadLeirar(preview, stega),
		loadHytter(preview, stega),
		loadOpptatt(preview, stega),
		loadPrisar(preview, stega)
	]);
	return {
		settings: settings.settings,
		navigasjon: navigasjon.navigasjon,
		leirar: leirar.items,
		hytter: hytter.items,
		periodar: opptatt.items,
		prisar: prisar.items,
		example:
			settings.example ||
			navigasjon.example ||
			leirar.example ||
			hytter.example ||
			opptatt.example ||
			prisar.example
	};
}
