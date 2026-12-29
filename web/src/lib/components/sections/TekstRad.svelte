<script lang="ts">
	import Lenkje from '#lib/components/Lenkje.svelte';
	import type { Lenkje as LenkjeType, Seksjon } from '#lib/content/types';

	let { seksjon }: { seksjon: Seksjon } = $props();
</script>

<section class="ramme seksjon seksjon--tett">
	{#if seksjon.tittel}<h2 class="f-h2">{seksjon.tittel}</h2>{/if}
	<div class="hytter-topp">
		{#if seksjon.tekst}<p class="f-tekst">{seksjon.tekst}</p>{/if}
		<Lenkje lenkje={seksjon.knapp as LenkjeType} />
	</div>
</section>

