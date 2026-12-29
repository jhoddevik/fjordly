import { redirect } from '@sveltejs/kit';

export async function GET({ url, cookies }) {
	cookies.delete('fjordly-preview', { path: '/' });
	redirect(307, url.searchParams.get('redirect') || '/');
}
