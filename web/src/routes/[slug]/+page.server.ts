import { loadSideForRoute } from '#lib/content/page';

export async function load({ params, locals }) {
	return loadSideForRoute(params.slug, locals.previewEnabled, locals.stegaEnabled);
}
