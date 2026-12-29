import { viewerToken } from './client';

export const PREVIEW_COOKIE = 'fjordly-preview';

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

export function tryggSti(value: string | null | undefined, fallback = '/'): string {
	if (!value) return fallback;
	let path = value;
	if (/^https?:\/\//i.test(value)) {
		try {
			const url = new URL(value);
			const local = url.hostname === 'localhost' || url.hostname === '127.0.0.1';
			if (!local || (url.port && url.port !== '5173')) return fallback;
			path = `${url.pathname}${url.search}`;
		} catch {
			return fallback;
		}
	}
	if (!path.startsWith('/') || path.startsWith('//') || path.includes('\\') || path.includes('://')) {
		return fallback;
	}
	return path;
}
