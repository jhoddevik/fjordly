import { PRESENTATION_COOKIE, PREVIEW_COOKIE, previewCookieClearAttrs, tryggSti } from '#lib/sanity/preview';

function clearCookie(
	name: string,
	attrs: {
		path: string;
		httpOnly: boolean;
		sameSite: 'none' | 'lax';
		secure: boolean;
		partitioned?: boolean;
	}
) {
	const parts = [
		`${name}=`,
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
	for (const name of [PREVIEW_COOKIE, PRESENTATION_COOKIE]) {
		headers.append('Set-Cookie', clearCookie(name, attrs));
		headers.append(
			'Set-Cookie',
			clearCookie(name, { ...attrs, partitioned: true, secure: true, sameSite: 'none' })
		);
		headers.append(
			'Set-Cookie',
			clearCookie(name, { path: '/', httpOnly: true, sameSite: 'lax', secure: false })
		);
	}
	return new Response(null, { status: 307, headers });
}
