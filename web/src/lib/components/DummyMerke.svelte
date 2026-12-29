<script lang="ts">
	let {
		show = true,
		preview = false,
		manglarToken = false,
		presentation = false
	}: { show?: boolean; preview?: boolean; manglarToken?: boolean; presentation?: boolean } = $props();
</script>

{#if preview && manglarToken}
	<p class="dummy">
		Førehandsvising viser publisert innhald. Utkast krev SANITY_VIEWER_TOKEN på tenaren. Token skal ikkje inn i git.
	</p>
{:else if preview}
	<p class="dummy">Førehandsvising av utkast. Endringar synest her før publisering.</p>
{:else if presentation}
	<p class="dummy">
		Presentasjon viser publisert innhald. Utkast krev SANITY_VIEWER_TOKEN på tenaren. Token skal ikkje inn i git.
	</p>
{/if}
{#if show}
	<p class="dummy">
		Dømeinnhald. Tekst, datoar, prisar og sengetal er ikkje stadfesta. Bileta er skjermbilete til utvikling.
		Logoen må godkjennast av Normisjon. Kalenderen viser ikkje alle bookingar.
	</p>
{/if}
