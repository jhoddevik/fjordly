import type { Handle } from '@sveltejs/kit/hooks';
import { viewerToken } from '#lib/sanity/client';
import { PREVIEW_COOKIE, previewCookieValid } from '#lib/sanity/preview';

export const handle: Handle = async ({ event, resolve }) => {
	const previewEnabled = await previewCookieValid(event.cookies.get(PREVIEW_COOKIE));
	event.locals.previewEnabled = previewEnabled;
	event.locals.previewManglarToken = previewEnabled && !viewerToken();

	const response = await resolve(event);
	response.headers.set('Content-Security-Policy', "frame-ancestors 'self' http://localhost:3333");
	return response;
};
