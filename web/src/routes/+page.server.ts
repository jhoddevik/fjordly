import { loadSideForRoute } from '#lib/content/page';

export async function load({ locals }) {
	return loadSideForRoute('framside', locals.previewEnabled, locals.stegaEnabled);
}
