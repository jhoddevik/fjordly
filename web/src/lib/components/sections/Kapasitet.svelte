<script lang="ts">
	import { stegaClean } from '@sanity/client/stega';
	import type { Seksjon } from '#lib/content/types';

	type Rad = { namn?: string; tal?: string; stolpe?: string };
	let { seksjon }: { seksjon: Seksjon } = $props();
	const rader = $derived((seksjon.rader as Rad[]) || []);
</script>

<section class="band band--kvit">
	<div class="ramme band kapasitet">
		<div class="kapasitet__tekst">
			<h2 class="f-h2">{seksjon.tittel}</h2>
			<p class="f-tekst">{seksjon.tekst}</p>
		</div>
		<div class="kapasitet__stolpar">
			{#each rader as rad}
				<div class="kapasitet__rad">
					<div class="kapasitet__namn"><span>{rad.namn}</span><span class="f-h3">{rad.tal}</span></div>
					<div class="f-stolpe"><span style="width: {stegaClean(String(rad.stolpe || 0))}%"></span></div>
				</div>
			{/each}
		</div>
	</div>
</section>
