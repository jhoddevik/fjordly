import { defineEnvVars } from '@sveltejs/kit/env';

const optionalString = (value: string | undefined) => value ?? '';

export const variables = defineEnvVars({
	PUBLIC_SANITY_PROJECT_ID: {
		public: true,
		schema: (value: string | undefined) => value || 'ottu0bcu'
	},
	PUBLIC_SANITY_DATASET: {
		public: true,
		schema: (value: string | undefined) => value || 'production'
	},
	SANITY_API_TOKEN: {
		schema: optionalString
	}
});
