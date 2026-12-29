import { viewerToken } from './client';
import { tryggSti as sjekkSti } from '../../../../shared/trygg-sti.mjs';

export { sjekkSti as tryggSti };

export const PREVIEW_COOKIE = 'fjordly-preview';
export const PRESENTATION_COOKIE = 'fjordly-presentation';

function same(a: string, b: string): boolean {
	if (a.length !== b.length) return false;
	let diff = 0;
	for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
	return diff === 0;
}

async function hmacHex(secret: string, value: string): Promise<string> {
	const encoder = new TextEncoder();
	const key = await crypto.subtle.importKey(
		'raw',
		encoder.encode(secret),
		{ name: 'HMAC', hash: 'SHA-256' },
		false,
		['sign']
	);
	const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(value));
	return [...new Uint8Array(signature)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

export async function previewCookieValue(): Promise<string> {
	const token = viewerToken();
	if (!token) return 'published';
	return hmacHex(token, 'fjordly-preview');
}

export async function previewCookieValid(value: string | undefined): Promise<boolean> {
	if (!value) return false;
	return same(value, await previewCookieValue());
}

function lokalHttp(url: URL): boolean {
	return (
		url.protocol === 'http:' &&
		(url.hostname === 'localhost' ||
			url.hostname === '127.0.0.1' ||
			url.hostname === '::1' ||
			url.hostname === '[::1]')
	);
}

/** Presentation set cookie i iframe. SameSite=None krev Secure; localhost er trygg kontekst. */
export function previewCookieAttrs(url: URL, request: Request) {
	const secure = url.protocol === 'https:' || lokalHttp(url);
	const partitioned =
		secure &&
		request.headers.get('sec-fetch-dest') === 'iframe' &&
		request.headers.get('sec-fetch-site') === 'cross-site';
	return {
		path: '/',
		httpOnly: true,
		sameSite: (secure ? 'none' : 'lax') as 'none' | 'lax',
		secure,
		...(partitioned ? { partitioned: true } : {}),
		maxAge: 60 * 60
	};
}

export function previewCookieClearAttrs(url: URL) {
	const secure = url.protocol === 'https:' || lokalHttp(url);
	return {
		path: '/',
		httpOnly: true,
		sameSite: (secure ? 'none' : 'lax') as 'none' | 'lax',
		secure
	};
}

