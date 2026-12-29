<script lang="ts">
	import Lenkje from '#lib/components/Lenkje.svelte';
	import type { Lenkje as LenkjeType, Seksjon } from '#lib/content/types';

	type Steg = { tittel?: string; tekst?: string };
	let { seksjon }: { seksjon: Seksjon } = $props();
	const steg = $derived((seksjon.steg as Steg[]) || []);
</script>

<section class="ramme seksjon">
	<h2 class="f-h2">{seksjon.tittel}</h2>
	<div class="steg">
		{#each steg as item, i}
			<div>
				<span class="steg__tal">{i + 1}</span>
				<h3>{item.tittel}</h3>
				<p class="f-tekst">{item.tekst}</p>
			</div>
		{/each}
	</div>
	<div>
		<Lenkje lenkje={seksjon.knapp as LenkjeType} />
	</div>
</section>
