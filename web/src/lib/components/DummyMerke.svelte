<script lang="ts">
	let { show = true }: { show?: boolean } = $props();
</script>

{#if show}
	<p class="dummy">
		Dømeinnhald. Tekst, datoar, prisar og sengetal er ikkje stadfesta. Bileta er skjermbilete til utvikling.
		Logoen må godkjennast av Normisjon.
	</p>
{/if}
