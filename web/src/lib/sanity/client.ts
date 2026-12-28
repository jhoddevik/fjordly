import { createClient, type SanityClient } from '@sanity/client';
import { PUBLIC_SANITY_DATASET, PUBLIC_SANITY_PROJECT_ID } from '$app/env/public';

export function sanityConfigured(): boolean {
	const projectId = PUBLIC_SANITY_PROJECT_ID?.trim();
	return Boolean(projectId && projectId !== 'placeholder' && projectId !== 'tl1nn62y');
}

export function getSanityClient(): SanityClient | null {
	if (!sanityConfigured()) return null;
	return createClient({
		projectId: PUBLIC_SANITY_PROJECT_ID,
		dataset: PUBLIC_SANITY_DATASET || 'production',
		apiVersion: '2024-01-01',
		useCdn: true
	});
}
