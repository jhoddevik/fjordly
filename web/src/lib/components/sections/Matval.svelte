<script lang="ts">
	import type { Seksjon } from '#lib/content/types';

	type Val = { tittel?: string; tekst?: string };
	let { seksjon }: { seksjon: Seksjon } = $props();
	const val = $derived((seksjon.val as Val[]) || []);
</script>

<section class="band band--rosa">
	<div class="ramme seksjon seksjon--tett">
		<h2 class="f-h2">{seksjon.tittel}</h2>
		<div class="matval">
			{#each val as item}
				<div>
					<h3>{item.tittel}</h3>
					<p class="f-tekst">{item.tekst}</p>
				</div>
			{/each}
		</div>
	</div>
</section>
