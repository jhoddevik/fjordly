import type { Handle } from '@sveltejs/kit/hooks';
import { PUBLIC_SANITY_STUDIO_URL } from '$app/env/public';
import { viewerToken } from '#lib/sanity/client';
import { PREVIEW_COOKIE, previewCookieValid } from '#lib/sanity/preview';

function studioOrigins(): string {
	const origins = new Set(['http://localhost:3333', 'http://127.0.0.1:3333']);
	try {
		const studio = new URL(PUBLIC_SANITY_STUDIO_URL || 'http://localhost:3333');
		if (studio.protocol === 'http:' || studio.protocol === 'https:') origins.add(studio.origin);
	} catch {
		// Ugyldig studio-URL skal ikkje opne ramma for andre originar.
	}
	return [...origins].join(' ');
}

export const handle: Handle = async ({ event, resolve }) => {
	const previewEnabled = await previewCookieValid(event.cookies.get(PREVIEW_COOKIE));
	event.locals.previewEnabled = previewEnabled;
	event.locals.previewManglarToken = previewEnabled && !viewerToken();

	const response = await resolve(event);
	response.headers.set('Content-Security-Policy', `frame-ancestors 'self' ${studioOrigins()}`);
	return response;
};
