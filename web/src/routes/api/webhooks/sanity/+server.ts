import { json } from '@sveltejs/kit';

export const prerender = false;

export async function POST() {
	return json({
		ok: true,
		message: 'Webhooken er klar. Kople han til ny byggjing når sida er sett opp hos vertsleverandøren.'
	});
}
