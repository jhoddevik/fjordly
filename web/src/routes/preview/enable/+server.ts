import { redirect } from '@sveltejs/kit';
import { validatePreviewUrl } from '@sanity/preview-url-secret';
import { getSanityClient, viewerToken } from '#lib/sanity/client';

const PREVIEW_COOKIE = 'fjordly-preview';

export async function GET({ url, cookies }) {
	const pathname = url.searchParams.get('sanity-preview-pathname') || '/';
	const token = viewerToken();
	const client = getSanityClient(false);

	if (token && client) {
		const { isValid, redirectTo } = await validatePreviewUrl(
			client.withConfig({ token, useCdn: false, perspective: 'published', stega: false }),
			url.toString()
		);
		if (isValid) {
			cookies.set(PREVIEW_COOKIE, '1', {
				path: '/',
				httpOnly: true,
				sameSite: 'lax',
				secure: false
			});
			redirect(307, redirectTo || pathname);
		}
	}

	// Utan Viewer-token kan utkast ikkje lesast. Presentation skal likevel kunne vise publisert lokal side.
	cookies.set(PREVIEW_COOKIE, '1', {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		secure: false
	});
	redirect(307, pathname);
}
