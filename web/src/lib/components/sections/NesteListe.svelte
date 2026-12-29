<script lang="ts">
	import Lenkje from '#lib/components/Lenkje.svelte';
	import type { Leir, Lenkje as LenkjeType, Seksjon } from '#lib/content/types';

	let { seksjon, leirar }: { seksjon: Seksjon; leirar: Leir[] } = $props();
	const synlege = $derived(leirar.filter((leir) => Boolean(leir.framme)));
</script>

<section class="neste f-mork">
	<div class="ramme seksjon">
		<h2 class="f-h2">{seksjon.tittel || 'Neste på Fjordly'}</h2>
		<div class="f-rader">
			{#each synlege as leir}
				<a class="neste__rad" href="/leirar">
					<span class={['neste__dato', leir.framsidedato.length > 10 && 'neste__dato--lang']}
						>{leir.framsidedato}{#if leir.framsidemanad}
							<span>{leir.framsidemanad}</span>{/if}</span
					>
					<span class="neste__namn">{leir.namn}</span>
					<span class="neste__info">{leir.frammeinfo || leir.kven}</span>
				</a>
			{/each}
		</div>
		<div>
			<Lenkje lenkje={(seksjon.knapp as LenkjeType) || { tekst: 'Alle leirar og arrangement', href: '/leirar', stil: 'rosa' }} />
		</div>
	</div>
</section>
