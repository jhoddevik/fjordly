<script lang="ts">
	import { bileteAlt, bileteSrc, type BiletRef } from '#lib/sanity/bilete';
	import type { Seksjon } from '#lib/content/types';

	let { seksjon }: { seksjon: Seksjon } = $props();
	const avsnitt = $derived((seksjon.avsnitt as string[]) || []);
	const bilete = $derived(seksjon.bilete as BiletRef | undefined);
</script>

<section class="holme">
	<div class="holme__bilete">
		<img src={bileteSrc(bilete, '/bilete/holme.jpg')} alt={bileteAlt(bilete)} />
	</div>
	<div class="holme__tekst">
		<h2 class="f-h2">{seksjon.tittel}</h2>
		{#each avsnitt as tekst}
			<p>{tekst}</p>
		{/each}
	</div>
</section>
