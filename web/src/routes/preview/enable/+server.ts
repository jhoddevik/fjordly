import { redirect, type Cookies } from '@sveltejs/kit';
import { validatePreviewUrl } from '@sanity/preview-url-secret';
import { getSanityClient, viewerToken } from '#lib/sanity/client';
import {
	PRESENTATION_COOKIE,
	PREVIEW_COOKIE,
	previewCookieAttrs,
	previewCookieValue,
	tryggSti
} from '#lib/sanity/preview';

async function setPreviewCookie(cookies: Cookies, url: URL, request: Request) {
	cookies.set(PREVIEW_COOKIE, await previewCookieValue(), previewCookieAttrs(url, request));
}

export async function GET({ url, cookies, request }) {
	const pathname = tryggSti(url.searchParams.get('sanity-preview-pathname'), url.origin);
	const token = viewerToken();
	const client = getSanityClient(false);
	let destinasjon = pathname;
	cookies.set(PRESENTATION_COOKIE, '1', previewCookieAttrs(url, request));

	const secret = url.searchParams.get('sanity-preview-secret');
	if (token && client && secret) {
		try {
			const { isValid, redirectTo } = await validatePreviewUrl(
				client.withConfig({ token, useCdn: false, perspective: 'published', stega: false }),
				url.toString()
			);
			if (isValid) {
				await setPreviewCookie(cookies, url, request);
				destinasjon = tryggSti(redirectTo, url.origin, pathname);
			}
		} catch {
			// Ugyldig token eller Sanity-feil skal ikkje gi 500 i Presentation-iframen.
			console.error('Førehandsvising kunne ikkje stadfeste preview-hemmeligheita.');
		}
	}

	redirect(307, destinasjon);
}
