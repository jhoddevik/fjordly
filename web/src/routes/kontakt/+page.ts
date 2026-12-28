import { loadSiteSettings } from '#lib/content/load';

export async function load() {
	return await loadSiteSettings();
}
