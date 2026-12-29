import { error } from '@sveltejs/kit';
import { loadSide, loadSideramme } from './load';

export async function loadSideForRoute(slug: string, preview: boolean) {
	const [ramme, side] = await Promise.all([loadSideramme(preview), loadSide(slug, preview)]);
	if (!side.side) error(404, 'Sida finst ikkje.');
	return {
		...ramme,
		side: side.side,
		example: ramme.example || side.example
	};
}
