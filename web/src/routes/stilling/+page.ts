import { error } from '@sveltejs/kit';
import { loadStilling } from '#lib/content/load';

export const prerender = true;

export async function load() {
	const stilling = await loadStilling();
	if (!stilling) error(404, 'Ingen ledig stilling');
	return { stilling };
}
