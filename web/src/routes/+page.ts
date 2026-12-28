import { loadArrangements } from '#lib/content/load';

export async function load() {
	const { items, example } = await loadArrangements();
	return { arrangements: items.slice(0, 3), example };
}
