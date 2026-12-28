import { error } from '@sveltejs/kit';
import { loadArrangement, loadArrangements } from '#lib/content/load';
import { loadSiteSettings } from '#lib/content/load';

export async function entries() {
	const { items } = await loadArrangements();
	return items.map((item) => ({ slug: item.slug }));
}

export async function load({ params }) {
	const [arrangement, { settings }] = await Promise.all([
		loadArrangement(params.slug),
		loadSiteSettings()
	]);
	if (!arrangement) error(404, 'Fann ikkje sida');
	return { arrangement, settings };
}
