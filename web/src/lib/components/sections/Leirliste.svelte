<script lang="ts">
	import Leirrad from '#lib/components/Leirrad.svelte';
	import Lenkje from '#lib/components/Lenkje.svelte';
	import type { Leir, Lenkje as LenkjeType, Seksjon } from '#lib/content/types';

	let { seksjon, leirar }: { seksjon: Seksjon; leirar: Leir[] } = $props();
</script>

<section class="ramme seksjon seksjon--tett">
	<h2 class="f-h2">{seksjon.tittel || 'Kommande arrangement'}</h2>
	<div class="leirliste">
		{#each leirar as leir}
			<Leirrad {leir} />
		{:else}
			<p class="tom-liste">Ingen kommande arrangement.</p>
		{/each}
	</div>
	{#if seksjon.fotnote}<p class="f-tekst">{seksjon.fotnote}</p>{/if}
	{#if seksjon.knapp}
		<div>
			<Lenkje lenkje={seksjon.knapp as LenkjeType} />
		</div>
	{/if}
</section>
