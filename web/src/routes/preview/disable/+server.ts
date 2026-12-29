import { PREVIEW_COOKIE, previewCookieClearAttrs, tryggSti } from '#lib/sanity/preview';

function clearCookie(attrs: {
	path: string;
	httpOnly: boolean;
	sameSite: 'none' | 'lax';
	secure: boolean;
	partitioned?: boolean;
}) {
	const parts = [
		`${PREVIEW_COOKIE}=`,
		`Path=${attrs.path}`,
		'HttpOnly',
		`SameSite=${attrs.sameSite === 'none' ? 'None' : 'Lax'}`,
		'Max-Age=0'
	];
	if (attrs.secure) parts.push('Secure');
	if (attrs.partitioned) parts.push('Partitioned');
	return parts.join('; ');
}

export async function GET({ url }) {
	const destinasjon = tryggSti(url.searchParams.get('redirect'), url.origin);
	const attrs = previewCookieClearAttrs(url);
	const headers = new Headers({ Location: destinasjon });
	headers.append('Set-Cookie', clearCookie(attrs));
	headers.append('Set-Cookie', clearCookie({ ...attrs, partitioned: true, secure: true, sameSite: 'none' }));
	headers.append('Set-Cookie', clearCookie({ path: '/', httpOnly: true, sameSite: 'lax', secure: false }));
	return new Response(null, { status: 307, headers });
}
