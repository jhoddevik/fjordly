import adapter from '@sveltejs/adapter-auto';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter(),
			prerender: {
				handleHttpError: ({ path, message, status }) => {
					if (status === 404 && (path === '/stilling' || path.startsWith('/api/'))) {
						return;
					}
					throw new Error(message);
				}
			}
		})
	],
	server: {
		port: 5173,
		fs: {
			allow: ['..']
		}
	}
});
