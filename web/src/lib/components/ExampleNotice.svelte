<script lang="ts">
	let { show = true }: { show?: boolean } = $props();
</script>

{#if show}
	<p class="bg-rosa/40 text-burgunder text-sm font-sans px-4 py-2 text-center">
		Dømeinnhald. Dette er ikkje publisert som fakta før Fjordly har godkjent teksten.
	</p>
{/if}
