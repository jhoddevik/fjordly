<script lang="ts">
	import Hyttekort from '#lib/components/Hyttekort.svelte';
	import Lenkje from '#lib/components/Lenkje.svelte';
	import type { Hytte, Lenkje as LenkjeType, Seksjon } from '#lib/content/types';

	let { seksjon, hytter }: { seksjon: Seksjon; hytter: Hytte[] } = $props();
</script>

<section class="ramme seksjon">
	<div class="hytter-topp">
		<h2 class="f-h2">{seksjon.tittel}</h2>
		<p class="f-tekst">{seksjon.tekst}</p>
	</div>
	<div class="hytter">
		{#each hytter as hytte}
			<Hyttekort {hytte} />
		{/each}
	</div>
	<div>
		<Lenkje lenkje={seksjon.lenkje as LenkjeType} />
	</div>
</section>
