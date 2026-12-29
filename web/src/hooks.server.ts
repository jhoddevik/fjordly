import type { Handle } from '@sveltejs/kit/hooks';
import { PUBLIC_SANITY_STUDIO_URL } from '$app/env/public';
import { viewerToken } from '#lib/sanity/client';
import {
	PRESENTATION_COOKIE,
	PREVIEW_COOKIE,
	previewCookieAttrs,
	previewCookieValid
} from '#lib/sanity/preview';

function studioOrigins(): string {
	const origins = new Set([
		'http://localhost:3333',
		'http://localhost:3334',
		'http://127.0.0.1:3333',
		'http://127.0.0.1:3334'
	]);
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
	const dest = event.request.headers.get('sec-fetch-dest');
	const framed = dest === 'iframe';
	if (framed) {
		event.cookies.set(PRESENTATION_COOKIE, '1', previewCookieAttrs(event.url, event.request));
	}
	const presentation = framed || (event.cookies.get(PRESENTATION_COOKIE) === '1' && dest !== 'document');
	event.locals.previewEnabled = previewEnabled;
	event.locals.previewManglarToken = !viewerToken();
	event.locals.presentation = presentation;
	event.locals.stegaEnabled = previewEnabled || presentation;

	const response = await resolve(event);
	response.headers.set('Content-Security-Policy', `frame-ancestors 'self' ${studioOrigins()}`);
	response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive, nosnippet');
	return response;
};
