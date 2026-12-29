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
	const pathname = tryggSti(url.searchParams.get('sanity-preview-pathname'), url.origin);
	const token = viewerToken();
	const client = getSanityClient(false);
	const secret = url.searchParams.get('sanity-preview-secret');

	if (token && client) {
		const { isValid, redirectTo } = await validatePreviewUrl(
			client.withConfig({ token, useCdn: false, perspective: 'published', stega: false }),
			url.toString()
		);
		if (!isValid) {
			redirect(307, pathname);
		}
		await setPreviewCookie(cookies);
		redirect(307, tryggSti(redirectTo, url.origin, pathname));
	}

	// Utan Viewer-token kan utkast ikkje lesast. Eit ugyldig eller ukontrollert secret skal ikkje setje cookie.
	if (secret) {
		redirect(307, pathname);
	}

	// Presentation utan token: vis publisert lokal side, utan å late som utkast er autoriserte.
	redirect(307, pathname);
}
