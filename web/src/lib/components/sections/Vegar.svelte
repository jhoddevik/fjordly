<script lang="ts">
	import { stegaClean } from '@sanity/client/stega';
	import Lenkje from '#lib/components/Lenkje.svelte';
	import { bileteAlt, bileteSrc, type BiletRef } from '#lib/sanity/bilete';
	import type { Lenkje as LenkjeType, Seksjon } from '#lib/content/types';

	type Veg = {
		tittel?: string;
		tekst?: string;
		lenkje?: LenkjeType;
		bilete?: BiletRef;
		hjorne?: string;
	};

	let { seksjon }: { seksjon: Seksjon } = $props();
	const vegar = $derived((seksjon.vegar as Veg[]) || []);
</script>

<section class="ramme seksjon">
	{#if seksjon.tittel}<h2 class="f-h2">{seksjon.tittel}</h2>{/if}
	<div class="vegar">
		{#each vegar as veg}
			<div class="veg">
				<img
					class={[
						'f-bilete',
						stegaClean(veg.hjorne || '') === 'rett' && 'bilete-rett',
						stegaClean(veg.hjorne || '') === 'venstre' && 'f-bilete--venstre'
					]}
					src={bileteSrc(veg.bilete)}
					alt={bileteAlt(veg.bilete)}
				/>
				<h3>{veg.tittel}</h3>
				<p class="f-tekst">{veg.tekst}</p>
				<Lenkje lenkje={veg.lenkje} />
			</div>
		{/each}
	</div>
</section>
