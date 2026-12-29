/** @param {string} verdi */
function harKontrollteikn(verdi) {
	for (let i = 0; i < verdi.length; i += 1) {
		const kode = verdi.charCodeAt(i);
		if (kode <= 0x1f || kode === 0x7f) return true;
	}
	return false;
}

/**
 * Resolve a redirect against the request origin and return only a same-origin path.
 * @param {string | null | undefined} value
 * @param {string} origin
 * @param {string} [fallback]
 * @returns {string}
 */
export function tryggSti(value, origin, fallback = '/') {
	if (!value || !origin) return fallback;
	if (harKontrollteikn(value) || value.includes('\\')) return fallback;

	try {
		const resolved = new URL(value, origin);
		if (resolved.origin !== origin) return fallback;
		const path = `${resolved.pathname}${resolved.search}${resolved.hash}`;
		if (!path.startsWith('/') || path.startsWith('//') || path.includes('\\') || harKontrollteikn(path)) {
			return fallback;
		}
		return path;
	} catch {
		return fallback;
	}
}
