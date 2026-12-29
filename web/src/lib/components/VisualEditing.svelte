<script lang="ts">
	import { refreshAll } from '$app/navigation';
	import { onMount } from 'svelte';

	let { enabled = false }: { enabled?: boolean } = $props();

	onMount(() => {
		const iRamme = window.self !== window.top;
		if (!enabled && !iRamme) return;
		let stop: (() => void) | undefined;
		let cancelled = false;
		void import('@sanity/visual-editing').then(({ enableVisualEditing }) => {
			if (cancelled) return;
			stop = enableVisualEditing({
				refresh: async () => {
					await refreshAll();
				}
			});
		});
		return () => {
			cancelled = true;
			stop?.();
		};
	});
</script>
