import { error } from '@sveltejs/kit';
import { loadSide, loadSideramme } from './load';

export async function loadSideForRoute(slug: string, preview: boolean, stega = preview) {
	const [ramme, side] = await Promise.all([
		loadSideramme(preview, stega),
		loadSide(slug, preview, stega)
	]);
	if (!side.side) error(404, 'Sida finst ikkje.');
	return {
		...ramme,
		side: side.side,
		example: ramme.example || side.example
	};
}
