import {getSanityClient, sanityConfigured} from '#lib/sanity/client';
import {
	aktuelt as placeholderAktuelt,
	arrangements as placeholderArrangements,
	pages as placeholderPages,
	siteSettings as placeholderSettings,
	stilling as placeholderStilling,
	usingExampleContent
} from './placeholder';
import type {AktueltSak, Arrangement, PageContent, SiteSettings, Stilling} from './types';

type Portable = Array<{_type?: string; children?: Array<{text?: string}>}> | undefined;

function blocksToParagraphs(blocks: Portable): string[] {
	if (!blocks) return [];
	return blocks
		.map((block) => (block.children || []).map((child) => child.text || '').join(''))
		.filter(Boolean);
}

function imageOrPlaceholder(url: string | undefined, fallback: string): string {
	return url || fallback;
}

export async function loadSiteSettings(): Promise<{settings: SiteSettings; example: boolean}> {
	const client = getSanityClient();
	if (!client) return {settings: placeholderSettings, example: usingExampleContent};
	try {
		const data = await client.fetch<Partial<SiteSettings> & {address?: {street?: string; postalCode?: string; city?: string}}>(
			`*[_type == "siteSettings"][0]{shortName, name, address, phone, email, owner, organizationNumber, vippsNumber, facebookUrl, holmelyUrl, smsAlertUrl, privacyUrl}`
		);
		if (!data?.name) return {settings: placeholderSettings, example: true};
		return {
			example: false,
			settings: {
				...placeholderSettings,
				...data,
				street: data.address?.street || placeholderSettings.street,
				postalCode: data.address?.postalCode || placeholderSettings.postalCode,
				city: data.address?.city || placeholderSettings.city
			}
		};
	} catch {
		return {settings: placeholderSettings, example: true};
	}
}

export async function loadArrangements(): Promise<{items: Arrangement[]; example: boolean}> {
	const client = getSanityClient();
	if (!client) return {items: placeholderArrangements, example: true};
	try {
		const rows = await client.fetch<
			Array<
				Arrangement & {
					image?: {asset?: {url?: string}; alt?: string};
					description?: Portable;
					practicalInfo?: Portable;
					slug?: {current?: string} | string;
				}
			>
		>(
			`*[_type == "arrangement" && coalesce(endDate, startDate) >= now()] | order(startDate asc){
				title, arrangor, arrangementType, startDate, endDate, registrationDeadline,
				ageFrom, ageTo, gradeFrom, gradeTo, guardianRequired, guardianMinAge,
				priceInfo, firstTimeFree, leaderPhone, externalRegistrationUrl, paymentInfo,
				"slug": slug.current, "imageUrl": image.asset->url, "imageAlt": image.alt,
				description, practicalInfo
			}`
		);
		if (!rows?.length) return {items: placeholderArrangements, example: true};
		return {
			example: false,
			items: rows.map((row) => ({
				slug: typeof row.slug === 'string' ? row.slug : '',
				title: row.title,
				arrangor: row.arrangor,
				arrangementType: row.arrangementType,
				startDate: row.startDate,
				endDate: row.endDate,
				registrationDeadline: row.registrationDeadline,
				ageFrom: row.ageFrom,
				ageTo: row.ageTo,
				gradeFrom: row.gradeFrom,
				gradeTo: row.gradeTo,
				guardianRequired: row.guardianRequired,
				guardianMinAge: row.guardianMinAge,
				priceInfo: row.priceInfo,
				firstTimeFree: row.firstTimeFree,
				leaderPhone: row.leaderPhone,
				externalRegistrationUrl: row.externalRegistrationUrl,
				paymentInfo: row.paymentInfo,
				image: imageOrPlaceholder((row as {imageUrl?: string}).imageUrl, '/placeholders/fjord.svg'),
				imageAlt: (row as {imageAlt?: string}).imageAlt || row.title,
				description: blocksToParagraphs(row.description),
				practicalInfo: blocksToParagraphs(row.practicalInfo)
			}))
		};
	} catch {
		return {items: placeholderArrangements, example: true};
	}
}

export async function loadArrangement(slug: string): Promise<Arrangement | null> {
	const {items} = await loadArrangements();
	return items.find((item) => item.slug === slug) || placeholderArrangements.find((item) => item.slug === slug) || null;
}

export async function loadAktuelt(): Promise<{items: AktueltSak[]; example: boolean}> {
	const client = getSanityClient();
	if (!client) return {items: placeholderAktuelt, example: true};
	try {
		const rows = await client.fetch<
			Array<{
				title: string;
				slug: string;
				ingress: string;
				publishedAt: string;
				imageUrl?: string;
				imageAlt?: string;
				content?: Portable;
			}>
		>(
			`*[_type == "aktuelt"] | order(publishedAt desc){
				title, "slug": slug.current, ingress, publishedAt,
				"imageUrl": image.asset->url, "imageAlt": image.alt, content
			}`
		);
		if (!rows?.length) return {items: placeholderAktuelt, example: true};
		return {
			example: false,
			items: rows.map((row) => ({
				slug: row.slug,
				title: row.title,
				ingress: row.ingress,
				publishedAt: row.publishedAt,
				image: imageOrPlaceholder(row.imageUrl, '/placeholders/fjord.svg'),
				imageAlt: row.imageAlt || row.title,
				content: blocksToParagraphs(row.content)
			}))
		};
	} catch {
		return {items: placeholderAktuelt, example: true};
	}
}

export async function loadAktueltSak(slug: string): Promise<AktueltSak | null> {
	const {items} = await loadAktuelt();
	return items.find((item) => item.slug === slug) || null;
}

export async function loadStilling(): Promise<Stilling | null> {
	const client = getSanityClient();
	if (!client) return placeholderStilling;
	try {
		const row = await client.fetch<{
			title: string;
			ingress?: string;
			content?: Portable;
			applyUrl?: string;
			applyEmail?: string;
		} | null>(`*[_type == "stilling" && published == true][0]{title, ingress, content, applyUrl, applyEmail}`);
		if (!row) return null;
		return {
			title: row.title,
			ingress: row.ingress,
			content: blocksToParagraphs(row.content),
			applyUrl: row.applyUrl,
			applyEmail: row.applyEmail
		};
	} catch {
		return placeholderStilling;
	}
}

export async function loadPage(key: keyof typeof placeholderPages): Promise<PageContent> {
	return placeholderPages[key];
}

export function cmsReady(): boolean {
	return sanityConfigured();
}
