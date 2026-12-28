import { error } from '@sveltejs/kit';
import { loadAktuelt, loadAktueltSak } from '#lib/content/load';

export async function entries() {
	const { items } = await loadAktuelt();
	return items.map((item) => ({ slug: item.slug }));
}

export async function load({ params }) {
	const item = await loadAktueltSak(params.slug);
	if (!item) error(404, 'Fann ikkje saka');
	return { item };
}
