<script lang="ts">
	import type { Seksjon, SiteSettings } from '#lib/content/types';

	type Rad = { _key?: string; tittel?: string; tekst?: string };
	let { seksjon, settings }: { seksjon: Seksjon; settings?: SiteSettings } = $props();

	const praktisk: Record<string, string | undefined> = $derived({
		tilkomst: settings?.tilkomst,
		tilrettelegging: settings?.tilrettelegging,
		batar: settings?.batar,
		bubil: settings?.bubil
	});

	const tittelNokkel: Record<string, string> = {
		Tilkomst: 'tilkomst',
		Tilrettelegging: 'tilrettelegging',
		Båtar: 'batar',
		Bubil: 'bubil'
	};

	const rader = $derived(
		((seksjon.rader as Rad[]) || []).map((rad) => {
			const nokkel = rad._key || (rad.tittel ? tittelNokkel[rad.tittel] : undefined);
			return {
				...rad,
				tekst: (nokkel && praktisk[nokkel]) || rad.tekst
			};
		})
	);
</script>

<section class="ramme seksjon vite">
	<h2 class="f-h2">{seksjon.tittel || 'Godt å vite'}</h2>
	<div class="vite__rader">
		{#each rader as rad}
			<div class="vite__rad">
				<h3>{rad.tittel}</h3>
				<p class="f-tekst">{rad.tekst}</p>
			</div>
		{/each}
	</div>
</section>
