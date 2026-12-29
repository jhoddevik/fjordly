import { loadSideramme } from '#lib/content/load';

export const prerender = false;

export async function load({ locals }) {
	const ramme = await loadSideramme(locals.previewEnabled);
	return {
		...ramme,
		previewEnabled: locals.previewEnabled,
		previewManglarToken: locals.previewManglarToken
	};
}
