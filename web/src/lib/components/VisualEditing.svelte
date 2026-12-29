<script lang="ts">
	import { onMount } from 'svelte';

	let { enabled = false }: { enabled?: boolean } = $props();

	onMount(() => {
		if (!enabled) return;
		let stop: (() => void) | undefined;
		void import('@sanity/visual-editing').then(({ enableVisualEditing }) => {
			stop = enableVisualEditing();
		});
		return () => stop?.();
	});
</script>
