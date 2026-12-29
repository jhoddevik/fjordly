import { loadLeirar } from '#lib/content/load';

export async function load() {
	const { items, example } = await loadLeirar();
	return { leirar: items.filter((leir) => leir.framme), example };
}
