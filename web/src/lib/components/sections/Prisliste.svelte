<script lang="ts">
	import Prisrad from '#lib/components/Prisrad.svelte';
	import type { Prislinje } from '#lib/data/prisar';
	import type { Seksjon } from '#lib/content/types';

	let { seksjon, prisar }: { seksjon: Seksjon; prisar: Prislinje[] } = $props();
</script>

<section class="band band--rosa">
	<div class="ramme prisar-band">
		<div class="prisar-band__tekst">
			<h2 class="f-h2">{seksjon.tittel || 'Prisar'}</h2>
			<p class="f-tekst">{seksjon.tekst}</p>
		</div>
		<div class="prisar-band__liste f-rader">
			{#each prisar as linje}
				<Prisrad {linje} />
			{/each}
		</div>
	</div>
</section>
