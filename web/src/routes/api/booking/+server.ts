import { json } from '@sveltejs/kit';
import { createClient } from '@sanity/client';
import { PUBLIC_SANITY_DATASET, PUBLIC_SANITY_PROJECT_ID } from '$app/env/public';
import { SANITY_API_TOKEN } from '$app/env/private';

export const prerender = false;

type BookingBody = {
	arrangementName?: string;
	dateFrom?: string;
	dateTo?: string;
	contactName?: string;
	phone?: string;
	email?: string;
	adults?: string;
	children?: string;
	food?: string;
	overnight?: string;
	roomWish?: string;
	allergies?: string;
	notes?: string;
};

export async function POST({ request }) {
	const body = (await request.json()) as BookingBody;
	const required = ['arrangementName', 'dateFrom', 'dateTo', 'contactName', 'phone', 'email'] as const;
	for (const field of required) {
		if (!body[field]?.toString().trim()) {
			return json({ message: 'Fyll ut alle påkravde felt.' }, { status: 400 });
		}
	}

	const projectId = PUBLIC_SANITY_PROJECT_ID?.trim();
	const token = SANITY_API_TOKEN?.trim();
	const dataset = PUBLIC_SANITY_DATASET || 'production';

	if (projectId && token && projectId !== 'tl1nn62y') {
		const client = createClient({
			projectId,
			dataset,
			apiVersion: '2024-01-01',
			token,
			useCdn: false
		});
		await client.create({
			_type: 'bookingForespurnad',
			arrangementName: body.arrangementName,
			dateFrom: body.dateFrom,
			dateTo: body.dateTo,
			contactName: body.contactName,
			phone: body.phone,
			email: body.email,
			adults: body.adults ? Number(body.adults) : undefined,
			children: body.children ? Number(body.children) : undefined,
			food: body.food,
			overnight: body.overnight === 'ja',
			roomWish: body.roomWish,
			allergies: body.allergies,
			notes: body.notes,
			submittedAt: new Date().toISOString(),
			status: 'ny'
		});
	}

	return json({
		ok: true,
		stored: Boolean(projectId && token && projectId !== 'tl1nn62y')
	});
}
