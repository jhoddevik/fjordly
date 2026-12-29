import { createClient, type SanityClient } from '@sanity/client';
import { PUBLIC_SANITY_DATASET, PUBLIC_SANITY_PROJECT_ID, PUBLIC_SANITY_STUDIO_URL } from '$app/env/public';
import { SANITY_VIEWER_TOKEN } from '$app/env/private';

export function sanityConfigured(): boolean {
	const projectId = PUBLIC_SANITY_PROJECT_ID?.trim();
	return Boolean(projectId && projectId !== 'placeholder' && projectId !== 'tl1nn62y');
}

export function viewerToken(): string {
	return SANITY_VIEWER_TOKEN?.trim() || '';
}

export function getSanityClient(preview = false, stega = preview): SanityClient | null {
	if (!sanityConfigured()) return null;
	const token = preview ? viewerToken() : '';
	const usePreview = Boolean(preview && token);
	const useStega = Boolean(stega || usePreview);
	return createClient({
		projectId: PUBLIC_SANITY_PROJECT_ID,
		dataset: PUBLIC_SANITY_DATASET || 'production',
		apiVersion: '2024-01-01',
		useCdn: !usePreview && !useStega,
		token: usePreview ? token : undefined,
		perspective: usePreview ? 'drafts' : 'published',
		stega: useStega
			? { enabled: true, studioUrl: PUBLIC_SANITY_STUDIO_URL || 'http://localhost:3333' }
			: { enabled: false }
	});
}
