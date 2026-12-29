import { stegaClean } from '@sanity/client/stega';

/** Felt som styrer filter, samanlikning, URL-ar, datoar og kalender. Synleg tekst held stega. */
const STYRE_NOKLAR = new Set([
	'_id',
	'_key',
	'_type',
	'_ref',
	'_rev',
	'id',
	'slug',
	'gruppe',
	'gjeld',
	'variant',
	'farge',
	'symbol',
	'hjorne',
	'stil',
	'href',
	'url',
	'sti',
	'symbolSti',
	'facebookUrl',
	'giftUrl',
	'privacyUrl',
	'volunteerHref',
	'externalRegistrationUrl',
	'fra',
	'til',
	'startDate',
	'endDate',
	'startTime',
	'endTime',
	'phone',
	'email',
	'nokkel',
	'stolpe'
]);

function rein(verdi: unknown, nokkel?: string): unknown {
	if (typeof verdi === 'string') {
		return nokkel && STYRE_NOKLAR.has(nokkel) ? stegaClean(verdi) : verdi;
	}
	if (Array.isArray(verdi)) {
		return verdi.map((item) => rein(item, nokkel));
	}
	if (verdi && typeof verdi === 'object') {
		const ut: Record<string, unknown> = {};
		for (const [key, child] of Object.entries(verdi)) {
			ut[key] = rein(child, key);
		}
		return ut;
	}
	return verdi;
}

export function reinStyreverdiar<T>(verdi: T): T {
	return rein(verdi) as T;
}
