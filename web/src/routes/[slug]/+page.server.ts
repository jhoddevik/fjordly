import { error } from '@sveltejs/kit';
import { loadSideForRoute } from '#lib/content/page';

export async function load({ params, locals }) {
	if (params.slug === 'demo' && !locals.previewEnabled) {
		error(404, 'Sida finst ikkje.');
	}
	return loadSideForRoute(params.slug, locals.previewEnabled, locals.stegaEnabled);
}
