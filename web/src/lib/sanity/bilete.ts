import { PUBLIC_SANITY_DATASET, PUBLIC_SANITY_PROJECT_ID } from '$app/env/public';

export type BiletRef = {
	sti?: string;
	alt?: string;
	url?: string;
	bilete?: { asset?: { _ref?: string } };
};

export function bileteSrc(bilete?: BiletRef | null, fallback = ''): string {
	if (bilete?.url) return bilete.url;
	const ref = bilete?.bilete?.asset?._ref;
	if (ref) {
		const [, id, size, format] = ref.split('-');
		if (id && size && format) {
			return `https://cdn.sanity.io/images/${PUBLIC_SANITY_PROJECT_ID}/${PUBLIC_SANITY_DATASET || 'production'}/${id}-${size}.${format}`;
		}
	}
	return bilete?.sti || fallback;
}

export function bileteAlt(bilete?: BiletRef | null, fallback = ''): string {
	return bilete?.alt || fallback;
}
