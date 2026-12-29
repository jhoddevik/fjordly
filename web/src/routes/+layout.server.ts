import { loadSiteSettings } from '#lib/content/load';

export const prerender = true;

export async function load() {
	const { settings, example } = await loadSiteSettings();
	return { settings, example };
}
