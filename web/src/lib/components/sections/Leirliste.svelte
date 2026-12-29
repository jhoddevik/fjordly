<script lang="ts">
	import { stegaClean } from '@sanity/client/stega';
	import Leirrad from '#lib/components/Leirrad.svelte';
	import Valgruppe from '#lib/components/Valgruppe.svelte';
	import type { Leir, Leirgruppe, Seksjon } from '#lib/content/types';

	let { seksjon, leirar }: { seksjon: Seksjon; leirar: Leir[] } = $props();
	let filter = $state('Alle');

	const grupper: Record<string, Leirgruppe | 'alle'> = {
		Alle: 'alle',
		Barn: 'barn',
		Ungdom: 'ungdom',
		Vaksne: 'vaksen'
	};

	const synlege = $derived(
		leirar.filter((leir) => grupper[filter] === 'alle' || stegaClean(leir.gruppe) === grupper[filter])
	);
</script>

<section class="ramme seksjon seksjon--tett">
	<div class="filterrad">
		<h2 class="f-h2">{seksjon.tittel || 'Kven skal på leir?'}</h2>
		<Valgruppe namn="Kven skal på leir?" verdi={filter} val={['Alle', 'Barn', 'Ungdom', 'Vaksne']} beige onvel={(verdi) => (filter = verdi)} />
	</div>
	<div class="leirliste">
		{#each synlege as leir}
			<Leirrad {leir} />
		{:else}
			<p class="tom-liste">Ingen arrangement i dette utvalet.</p>
		{/each}
	</div>
	{#if seksjon.fotnote}<p class="f-tekst">{seksjon.fotnote}</p>{/if}
</section>
