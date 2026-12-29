<script lang="ts">
	import { stegaClean } from '@sanity/client/stega';
	import Lenkje from '#lib/components/Lenkje.svelte';
	import { bileteAlt, bileteSrc, type BiletRef } from '#lib/sanity/bilete';
	import type { Lenkje as LenkjeType, Seksjon } from '#lib/content/types';

	let { seksjon }: { seksjon: Seksjon } = $props();

	const variant = $derived(stegaClean(String(seksjon.variant || 'framside')));
	const tittel = $derived(String(seksjon.tittel || ''));
	const ingress = $derived(String(seksjon.ingress || ''));
	const knappar = $derived((seksjon.knappar as LenkjeType[]) || []);
	const bilete = $derived(seksjon.bilete as BiletRef | undefined);
</script>

{#if variant === 'overnatting'}
	<section class="overnatting-hero">
		<img src={bileteSrc(bilete, '/bilete/hytter.jpg')} alt={bileteAlt(bilete)} />
		<div class="ramme">
			<div class="overnatting-hero__kort">
				<h1>{tittel}</h1>
				{#if ingress}<p class="f-ingress">{ingress}</p>{/if}
				{#if knappar.length}
					<div>
						{#each knappar as item}
							<Lenkje lenkje={item} />
						{/each}
					</div>
				{/if}
			</div>
		</div>
	</section>
{:else}
	<section class={['hero', variant === 'leir' && 'hero--leir']}>
		<div class={['hero__tekst', variant === 'leir' ? 'hero__tekst--burgunder' : 'hero__tekst--oransje']}>
			<h1>{tittel}</h1>
			{#if ingress}<p class="hero__ingress">{ingress}</p>{/if}
			{#if knappar.length}
				<div class="knapperad">
					{#each knappar as item}
						<Lenkje lenkje={item} />
					{/each}
				</div>
			{/if}
		</div>
		<div class={['hero__bilete', variant === 'leir' ? 'hero__bilete--leir' : 'hero__bilete--framside']}>
			<img src={bileteSrc(bilete)} alt={bileteAlt(bilete)} />
		</div>
	</section>
{/if}
