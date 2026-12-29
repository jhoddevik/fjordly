<script lang="ts">
	import Lenkje from '#lib/components/Lenkje.svelte';
	import type { Lenkje as LenkjeType, Seksjon } from '#lib/content/types';

	let { seksjon }: { seksjon: Seksjon } = $props();
</script>

<section class="ramme selskap-topp">
	<h1>{seksjon.tittel}</h1>
	<div class="selskap-topp__side">
		<p>{seksjon.tekst}</p>
		<Lenkje lenkje={seksjon.knapp as LenkjeType} />
	</div>
</section>
