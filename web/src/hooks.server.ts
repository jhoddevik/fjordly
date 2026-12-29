import type { Handle } from '@sveltejs/kit/hooks';
import { viewerToken } from '#lib/sanity/client';

const PREVIEW_COOKIE = 'fjordly-preview';

export const handle: Handle = async ({ event, resolve }) => {
	const previewEnabled = event.cookies.get(PREVIEW_COOKIE) === '1';
	event.locals.previewEnabled = previewEnabled;
	event.locals.previewManglarToken = previewEnabled && !viewerToken();

	const response = await resolve(event);
	response.headers.set('Content-Security-Policy', "frame-ancestors 'self' http://localhost:3333");
	return response;
};
