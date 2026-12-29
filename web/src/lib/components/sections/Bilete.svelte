<script lang="ts">
	import { stegaClean } from '@sanity/client/stega';
	import { bileteAlt, bileteSrc, type BiletRef } from '#lib/sanity/bilete';
	import type { Seksjon } from '#lib/content/types';

	let { seksjon }: { seksjon: Seksjon } = $props();
	const bilete = $derived(seksjon.bilete as BiletRef | undefined);
	const variant = $derived(stegaClean(String(seksjon.variant || 'full')));
</script>

{#if variant === 'stove'}
	<section class="ramme">
		<img class="stovebilete" src={bileteSrc(bilete, '/bilete/stove.jpg')} alt={bileteAlt(bilete)} />
	</section>
{:else}
	<img class="fullbilete" src={bileteSrc(bilete)} alt={bileteAlt(bilete)} />
{/if}
