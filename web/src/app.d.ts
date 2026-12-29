// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		interface Locals {
			previewEnabled: boolean;
			previewManglarToken: boolean;
			presentation: boolean;
			stegaEnabled: boolean;
		}
	}
}

export {};
