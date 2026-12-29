import { redirect } from '@sveltejs/kit';
import { PREVIEW_COOKIE, tryggSti } from '#lib/sanity/preview';

export async function GET({ url, cookies }) {
	cookies.delete(PREVIEW_COOKIE, { path: '/' });
	redirect(307, tryggSti(url.searchParams.get('redirect'), url.origin));
}
