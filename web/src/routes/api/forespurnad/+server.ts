import { json } from '@sveltejs/kit';
import { createClient } from '@sanity/client';
import { PUBLIC_SANITY_DATASET, PUBLIC_SANITY_PROJECT_ID } from '$app/env/public';
import { SANITY_API_TOKEN } from '$app/env/private';

export const prerender = false;

type Forespurnad = {
	type?: string;
	dateFrom?: string;
	dateTo?: string;
	people?: string;
	overnight?: string;
	rental?: string;
	food?: string;
	contactName?: string;
	phone?: string;
	email?: string;
	notes?: string;
};

export async function POST({ request }) {
	const body = (await request.json()) as Forespurnad;
	const required = ['dateFrom', 'dateTo', 'contactName', 'phone', 'email'] as const;
	for (const field of required) {
		if (!body[field]?.toString().trim()) {
			return json({ message: 'Fyll ut alle påkravde felt.' }, { status: 400 });
		}
	}

	const projectId = PUBLIC_SANITY_PROJECT_ID?.trim();
	const token = SANITY_API_TOKEN?.trim();
	const dataset = PUBLIC_SANITY_DATASET || 'production';
	const kanLagre = Boolean(projectId && token && projectId !== 'tl1nn62y');

	if (kanLagre && projectId && token) {
		const client = createClient({
			projectId,
			dataset,
			apiVersion: '2024-01-01',
			token,
			useCdn: false
		});
		await client.create({
			_type: 'bookingForespurnad',
			arrangementName: body.type,
			dateFrom: body.dateFrom,
			dateTo: body.dateTo,
			people: body.people ? Number(body.people) : undefined,
			overnight: body.overnight,
			rental: body.rental,
			food: body.food,
			contactName: body.contactName,
			phone: body.phone,
			email: body.email,
			notes: body.notes,
			submittedAt: new Date().toISOString(),
			status: 'ny'
		});
	}

	return json({ ok: true, stored: kanLagre });
}
