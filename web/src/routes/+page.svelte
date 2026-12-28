<script lang="ts">
	import CampCard from '#lib/components/CampCard.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Fjordly — leirstad ved Nordfjorden</title>
</svelte:head>

<section class="relative">
	<img src="/placeholders/fjord.svg" alt="Plasshaldar: fjord ved Fjordly" class="w-full h-[50vh] object-cover" />
	<div class="absolute inset-0 bg-burgunder/35 flex items-end">
		<div class="container mx-auto px-4 pb-10 text-hvit">
			<h1 class="font-heading text-5xl md:text-6xl mb-2">Fjordly</h1>
			<p class="text-xl mb-6">Leirstad ved Nordfjorden</p>
			<div class="flex flex-wrap gap-3">
				<a href="/leirar" class="bg-oransje text-hvit px-5 py-3 rounded-lg font-semibold">Sjå leirar</a>
				<a href="/praktisk" class="bg-hvit text-burgunder px-5 py-3 rounded-lg font-semibold">Praktisk for føresette</a>
			</div>
		</div>
	</div>
</section>

<section class="container mx-auto px-4 py-12">
	<div class="flex items-end justify-between gap-4 mb-6">
		<h2 class="font-heading text-3xl">Neste leirar</h2>
		<a href="/leirar" class="text-oransje font-semibold">Alle leirar og arrangement</a>
	</div>
	<div class="grid md:grid-cols-3 gap-6">
		{#each data.arrangements as item}
			<CampCard {item} />
		{/each}
	</div>
</section>

<section class="container mx-auto px-4 py-8">
	<h2 class="font-heading text-3xl mb-6">Eg er...</h2>
	<div class="grid md:grid-cols-3 gap-6">
		<a href="/praktisk" class="bg-hvit rounded-xl p-6 shadow">
			<h3 class="font-heading text-2xl mb-2">Føresett</h3>
			<p>Praktisk info og lenkje til påmelding.</p>
		</a>
		<a href="/leirar" class="bg-hvit rounded-xl p-6 shadow">
			<h3 class="font-heading text-2xl mb-2">Ungdom</h3>
			<p>Finn din leir.</p>
		</a>
		<a href="/booking" class="bg-hvit rounded-xl p-6 shadow">
			<h3 class="font-heading text-2xl mb-2">Gruppe / leiar</h3>
			<p>Booking eller bli frivillig.</p>
		</a>
	</div>
</section>

<section class="container mx-auto px-4 py-12 grid md:grid-cols-2 gap-8 items-center">
	<img src="/placeholders/hytter.svg" alt="Plasshaldar: hytter" class="rounded-xl w-full" />
	<div>
		<h2 class="font-heading text-3xl mb-4">Om staden</h2>
		<p class="font-serif mb-4">
			Fjordly Ungdomssenter ligg ved Nordfjorden på Bryggja. Acta har leirar her, og grupper kan leige plassen.
		</p>
		<a href="/om-fjordly" class="text-oransje font-semibold">Om Fjordly</a>
	</div>
</section>

<section class="bg-hvit/60 py-12">
	<div class="container mx-auto px-4">
		<h2 class="font-heading text-3xl mb-4">Grupper</h2>
		<p class="mb-6">Leige hytter og hus til leir, helg eller samling. Førespurnaden lovar ikkje ledig kapasitet.</p>
		<a href="/booking" class="bg-rodbrun text-hvit px-5 py-3 rounded-lg font-semibold">Booking</a>
	</div>
</section>
