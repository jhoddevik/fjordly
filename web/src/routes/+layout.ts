import { loadSiteSettings, loadStilling } from '#lib/content/load';
import { mainMenu, moreMenu } from '#lib/content/placeholder';

export const prerender = true;

export async function load() {
	const [{ settings, example }, stilling] = await Promise.all([loadSiteSettings(), loadStilling()]);
	return {
		settings,
		example,
		stillingVisible: Boolean(stilling),
		mainMenu,
		moreMenu
	};
}
