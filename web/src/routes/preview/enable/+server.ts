import { redirect, type Cookies } from '@sveltejs/kit';
import { validatePreviewUrl } from '@sanity/preview-url-secret';
import { getSanityClient, viewerToken } from '#lib/sanity/client';
import { PREVIEW_COOKIE, previewCookieValue, tryggSti } from '#lib/sanity/preview';

async function setPreviewCookie(cookies: Cookies) {
	cookies.set(PREVIEW_COOKIE, await previewCookieValue(), {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		secure: false
	});
}

export async function GET({ url, cookies }) {
	const pathname = tryggSti(url.searchParams.get('sanity-preview-pathname'));
	const token = viewerToken();
	const client = getSanityClient(false);

	if (token && client) {
		const { isValid, redirectTo } = await validatePreviewUrl(
			client.withConfig({ token, useCdn: false, perspective: 'published', stega: false }),
			url.toString()
		);
		if (!isValid) {
			redirect(307, pathname);
		}
		await setPreviewCookie(cookies);
		redirect(307, tryggSti(redirectTo, pathname));
	}

	// Utan Viewer-token kan utkast ikkje lesast. Presentation skal likevel kunne vise publisert lokal side.
	await setPreviewCookie(cookies);
	redirect(307, pathname);
}
