import { loadPage, loadSiteSettings } from '#lib/content/load';

export async function load() {
	const [page, { settings }] = await Promise.all([loadPage('praktisk'), loadSiteSettings()]);
	return { page, settings };
}
