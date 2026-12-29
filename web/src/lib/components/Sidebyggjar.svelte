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

	let { side, data }: { side: Side; data: SideData } = $props();
</script>

{#each side.seksjoner as seksjon (seksjon._key || seksjon._type)}
	{#if seksjon._type === 'seksjonHero'}
		<Hero {seksjon} />
	{:else if seksjon._type === 'seksjonVegar'}
		<Vegar {seksjon} />
	{:else if seksjon._type === 'seksjonNeste'}
		<NesteListe {seksjon} leirar={data.leirar} />
	{:else if seksjon._type === 'seksjonHolme'}
		<Holme {seksjon} />
	{:else if seksjon._type === 'seksjonBand'}
		<Band {seksjon} />
	{:else if seksjon._type === 'seksjonLeirliste'}
		<Leirliste {seksjon} leirar={data.leirar} />
	{:else if seksjon._type === 'seksjonTekstRad'}
		<TekstRad {seksjon} />
	{:else if seksjon._type === 'seksjonHytter'}
		<Hytter {seksjon} hytter={data.hytter} />
	{:else if seksjon._type === 'seksjonBilete'}
		<Bilete {seksjon} />
	{:else if seksjon._type === 'seksjonMatval'}
		<Matval {seksjon} />
	{:else if seksjon._type === 'seksjonVite'}
		<Vite {seksjon} />
	{:else if seksjon._type === 'seksjonSelskapTopp'}
		<SelskapTopp {seksjon} />
	{:else if seksjon._type === 'seksjonTodelt'}
		<Todelt {seksjon} />
	{:else if seksjon._type === 'seksjonKapasitet'}
		<Kapasitet {seksjon} />
	{:else if seksjon._type === 'seksjonMatband'}
		<Matband {seksjon} />
	{:else if seksjon._type === 'seksjonSteg'}
		<Steg {seksjon} />
	{:else if seksjon._type === 'seksjonKalender'}
		<KalenderSeksjon {seksjon} periodar={data.periodar} prisar={data.prisar} />
	{:else if seksjon._type === 'seksjonPrisliste'}
		<Prisliste {seksjon} prisar={data.prisar} />
	{:else if seksjon._type === 'seksjonForespurnad'}
		<ForespurnadSeksjon {seksjon} settings={data.settings} />
	{/if}
{/each}
