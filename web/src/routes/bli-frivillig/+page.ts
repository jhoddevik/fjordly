import { loadPage } from '#lib/content/load';

export async function load() {
	return { page: await loadPage('frivillig') };
}
