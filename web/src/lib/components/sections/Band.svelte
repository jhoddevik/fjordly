<script lang="ts">
	import { stegaClean } from '@sanity/client/stega';
	import Lenkje from '#lib/components/Lenkje.svelte';
	import type { Lenkje as LenkjeType, Seksjon } from '#lib/content/types';

	let { seksjon }: { seksjon: Seksjon } = $props();
	const farge = $derived(stegaClean(String(seksjon.farge || 'oransje')));
	const knappar = $derived((seksjon.knappar as LenkjeType[]) || []);
	const symbol = $derived(stegaClean(String(seksjon.symbol || 'hjarte')));
	const symbolSrc = $derived(symbol === 'folk' ? '/bilete/folk-bu.png' : '/bilete/hjarte-bu.png');
</script>

<section class={['band', farge === 'rosa' ? 'band--rosa' : farge === 'kvit' ? 'band--kvit' : 'band--oransje']}>
	<div class="ramme band__rad">
		{#if symbol !== 'ingen'}
			<img class={['band__symbol', symbol === 'folk' && 'band__symbol--folk']} src={symbolSrc} alt="" />
		{/if}
		<div class="band__tekst">
			<h2 class="f-h2">{seksjon.tittel}</h2>
			{#if seksjon.tekst}<p class="f-ingress">{seksjon.tekst}</p>{/if}
			{#if knappar.length}
				<div class="knapperad">
					{#each knappar as item}
						<Lenkje lenkje={item} />
					{/each}
				</div>
			{/if}
		</div>
	</div>
</section>
