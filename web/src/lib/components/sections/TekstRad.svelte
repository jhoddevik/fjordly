<script lang="ts">
	import Lenkje from '#lib/components/Lenkje.svelte';
	import type { Lenkje as LenkjeType, Seksjon } from '#lib/content/types';

	let { seksjon }: { seksjon: Seksjon } = $props();
</script>

<section class="ramme seksjon seksjon--tett">
	<h2 class="f-h2">{seksjon.tittel}</h2>
	<div class="hytter-topp">
		<p class="f-tekst">{seksjon.tekst}</p>
		<Lenkje lenkje={seksjon.knapp as LenkjeType} />
	</div>
</section>
