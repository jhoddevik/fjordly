<script lang="ts">
	import { stegaClean } from '@sanity/client/stega';
	import Lenkje from '#lib/components/Lenkje.svelte';
	import type { Lenkje as LenkjeType, Seksjon } from '#lib/content/types';

	type Del = { symbolSti?: string; tittel?: string; avsnitt?: string[]; lenkje?: LenkjeType };
	let { seksjon }: { seksjon: Seksjon } = $props();
	const delar = $derived((seksjon.delar as Del[]) || []);
</script>

<section class="ramme seksjon">
	<div class="todelt">
		{#each delar as del}
			<div class="todelt__del">
				{#if del.symbolSti}<img src={stegaClean(del.symbolSti)} alt="" />{/if}
				<h2 class="f-h2">{del.tittel}</h2>
				{#each del.avsnitt || [] as tekst}
					<p>{tekst}</p>
				{/each}
				<Lenkje lenkje={del.lenkje} />
			</div>
		{/each}
	</div>
</section>
