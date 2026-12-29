const TILLATNE_SKJEMA = new Set(['https:', 'http:', 'mailto:', 'tel:']);

/**
 * Fjern usynlege stega-teikn før adressa blir sjekka.
 * @param {unknown} verdi
 * @returns {string}
 */
export function reinsLenkje(verdi) {
	if (typeof verdi !== 'string') return '';
	return verdi.replace(/[\u200B-\u200D\u2060\uFEFF]/g, '').replace(/[\u{E0000}-\u{E007F}]/gu, '');
}

/** @param {string} verdi */
function harKontrollteikn(verdi) {
	for (let i = 0; i < verdi.length; i += 1) {
		const kode = verdi.charCodeAt(i);
		if (kode <= 0x1f || kode === 0x7f) return true;
	}
	return false;
}

/**
 * Returner ei trygg adresse, eller null når lenkja ikkje skal visast.
 * Tillèt https, http, mailto, tel og stiar som startar med éin /.
 * @param {unknown} verdi
 * @returns {string | null}
 */
export function tryggLenkje(verdi) {
	const utanStega = reinsLenkje(verdi);
	if (!utanStega || harKontrollteikn(utanStega) || utanStega.includes('\\')) return null;

	const rein = utanStega.trim();
	if (!rein || rein.startsWith('//')) return null;

	if (rein.startsWith('/')) {
		if (rein.includes('://')) return null;
		return rein;
	}

	let url;
	try {
		url = new URL(rein);
	} catch {
		return null;
	}
	if (!TILLATNE_SKJEMA.has(url.protocol)) return null;
	return rein;
}

/**
 * @param {unknown} verdi
 * @returns {boolean}
 */
export function erTryggLenkje(verdi) {
	return tryggLenkje(verdi) !== null;
}
