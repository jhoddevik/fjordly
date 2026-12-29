<script lang="ts">
	import Band from '#lib/components/sections/Band.svelte';
	import Bilete from '#lib/components/sections/Bilete.svelte';
	import ForespurnadSeksjon from '#lib/components/sections/ForespurnadSeksjon.svelte';
	import Hero from '#lib/components/sections/Hero.svelte';
	import Holme from '#lib/components/sections/Holme.svelte';
	import Hytter from '#lib/components/sections/Hytter.svelte';
	import KalenderSeksjon from '#lib/components/sections/KalenderSeksjon.svelte';
	import Kapasitet from '#lib/components/sections/Kapasitet.svelte';
	import Leirliste from '#lib/components/sections/Leirliste.svelte';
	import Matband from '#lib/components/sections/Matband.svelte';
	import Matval from '#lib/components/sections/Matval.svelte';
	import NesteListe from '#lib/components/sections/NesteListe.svelte';
	import Prisliste from '#lib/components/sections/Prisliste.svelte';
	import SelskapTopp from '#lib/components/sections/SelskapTopp.svelte';
	import Steg from '#lib/components/sections/Steg.svelte';
	import TekstRad from '#lib/components/sections/TekstRad.svelte';
	import Todelt from '#lib/components/sections/Todelt.svelte';
	import Vegar from '#lib/components/sections/Vegar.svelte';
	import Vite from '#lib/components/sections/Vite.svelte';
	import type { Side, SideData } from '#lib/content/types';
	import { stegaClean } from '@sanity/client/stega';

	let { side, data }: { side: Side; data: SideData } = $props();
	const typeAv = (seksjon: Side['seksjoner'][number]) => stegaClean(seksjon._type);
	const demo = $derived(stegaClean(side.slug) === 'demo');
	const demoNamn: Record<string, string> = {
		seksjonHero: 'Hero',
		seksjonVegar: 'Vegkort',
		seksjonNeste: 'Nesteliste',
		seksjonHolme: 'Holme',
		seksjonBand: 'Band',
		seksjonLeirliste: 'Leirliste',
		seksjonTekstRad: 'Tekst og knapp',
		seksjonHytter: 'Hytter',
		seksjonBilete: 'Bilete',
		seksjonMatval: 'Matval',
		seksjonVite: 'Godt å vite',
		seksjonSelskapTopp: 'Selskapstopp',
		seksjonTodelt: 'Todelt',
		seksjonKapasitet: 'Kapasitet',
		seksjonMatband: 'Matband',
		seksjonSteg: 'Steg',
		seksjonKalender: 'Kalender',
		seksjonPrisliste: 'Prisliste',
		seksjonForespurnad: 'Førespurnadsskjema'
	};
</script>

{#each side.seksjoner as seksjon (stegaClean(seksjon._key || seksjon._type))}
	{#if demo}
		<p class="dummy">Døme: {demoNamn[typeAv(seksjon)] || typeAv(seksjon)}</p>
	{/if}
	{#if typeAv(seksjon) === 'seksjonHero'}
		<Hero {seksjon} />
	{:else if typeAv(seksjon) === 'seksjonVegar'}
		<Vegar {seksjon} />
	{:else if typeAv(seksjon) === 'seksjonNeste'}
		<NesteListe {seksjon} leirar={data.leirar} />
	{:else if typeAv(seksjon) === 'seksjonHolme'}
		<Holme {seksjon} />
	{:else if typeAv(seksjon) === 'seksjonBand'}
		<Band {seksjon} />
	{:else if typeAv(seksjon) === 'seksjonLeirliste'}
		<Leirliste {seksjon} leirar={data.leirar} />
	{:else if typeAv(seksjon) === 'seksjonTekstRad'}
		<TekstRad {seksjon} />
	{:else if typeAv(seksjon) === 'seksjonHytter'}
		<Hytter {seksjon} hytter={data.hytter} />
	{:else if typeAv(seksjon) === 'seksjonBilete'}
		<Bilete {seksjon} />
	{:else if typeAv(seksjon) === 'seksjonMatval'}
		<Matval {seksjon} />
	{:else if typeAv(seksjon) === 'seksjonVite'}
		<Vite {seksjon} settings={data.settings} />
	{:else if typeAv(seksjon) === 'seksjonSelskapTopp'}
		<SelskapTopp {seksjon} />
	{:else if typeAv(seksjon) === 'seksjonTodelt'}
		<Todelt {seksjon} />
	{:else if typeAv(seksjon) === 'seksjonKapasitet'}
		<Kapasitet {seksjon} />
	{:else if typeAv(seksjon) === 'seksjonMatband'}
		<Matband {seksjon} />
	{:else if typeAv(seksjon) === 'seksjonSteg'}
		<Steg {seksjon} />
	{:else if typeAv(seksjon) === 'seksjonKalender'}
		<KalenderSeksjon {seksjon} periodar={data.periodar} prisar={data.prisar} />
	{:else if typeAv(seksjon) === 'seksjonPrisliste'}
		<Prisliste {seksjon} prisar={data.prisar} />
	{:else if typeAv(seksjon) === 'seksjonForespurnad'}
		<ForespurnadSeksjon {seksjon} settings={data.settings} />
	{/if}
{/each}
