<script lang="ts">
	import { bileteAlt, bileteSrc, type BiletRef } from '#lib/sanity/bilete';
	import type { Seksjon } from '#lib/content/types';

	let { seksjon }: { seksjon: Seksjon } = $props();
	const avsnitt = $derived((seksjon.avsnitt as string[]) || []);
	const bilete = $derived(seksjon.bilete as BiletRef | undefined);
</script>

<section class="matband">
	<div class="matband__tekst">
		<h2 class="f-h2">{seksjon.tittel}</h2>
		{#each avsnitt as tekst, i}
			<p class={i === avsnitt.length - 1 ? 'f-tekst' : undefined}>{tekst}</p>
		{/each}
	</div>
	<div class="matband__bilete">
		<img src={bileteSrc(bilete, '/bilete/brod.jpg')} alt={bileteAlt(bilete)} />
	</div>
</section>
