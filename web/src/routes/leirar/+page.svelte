<script lang="ts">
	import CampCard from '#lib/components/CampCard.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let arrangor = $state('alle');
	let type = $state('alle');
	let alder = $state('alle');
	let filtersOpen = $state(false);

	const filtered = $derived(
		data.items.filter((item) => {
			if (arrangor !== 'alle' && item.arrangor !== arrangor) return false;
			if (type === 'leir' && item.arrangementType !== 'leir') return false;
			if (type === 'anna' && item.arrangementType === 'leir') return false;
			if (alder === 'barn' && !(item.ageFrom || (item.gradeTo && item.gradeTo <= 7))) return false;
			if (alder === 'ungdom' && !(item.gradeFrom && item.gradeFrom >= 8)) return false;
			return true;
		})
	);
</script>

<svelte:head>
	<title>Leirar og arrangement — Fjordly</title>
</svelte:head>

<section class="container mx-auto px-4 py-10">
	<h1 class="font-heading text-4xl mb-6">Leirar og arrangement</h1>

	<button class="md:hidden mb-4 underline" type="button" onclick={() => (filtersOpen = !filtersOpen)}>
		Filtrer
	</button>

	<div class="flex flex-wrap gap-3 mb-8 {filtersOpen ? '' : 'hidden md:flex'}">
		<select bind:value={arrangor} class="rounded-lg border border-burgunder/20 px-3 py-2 bg-hvit">
			<option value="alle">Alle arrangørar</option>
			<option value="acta">Acta</option>
			<option value="fjordly">Fjordly</option>
		</select>
		<select bind:value={type} class="rounded-lg border border-burgunder/20 px-3 py-2 bg-hvit">
			<option value="alle">Alle typar</option>
			<option value="leir">Leir</option>
			<option value="anna">Anna</option>
		</select>
		<select bind:value={alder} class="rounded-lg border border-burgunder/20 px-3 py-2 bg-hvit">
			<option value="alle">Alder / klasse</option>
			<option value="barn">Barn</option>
			<option value="ungdom">Ungdom</option>
		</select>
	</div>

	{#if filtered.length === 0}
		<div class="bg-hvit rounded-xl p-8">
			<p class="mb-4">Ingen arrangement i dette utvalet.</p>
			<div class="flex gap-4">
				<a href="/praktisk" class="text-oransje font-semibold">Praktisk info</a>
				<a href="/kontakt" class="text-oransje font-semibold">Kontakt</a>
			</div>
		</div>
	{:else}
		<div class="grid md:grid-cols-2 gap-6">
			{#each filtered as item}
				<CampCard {item} />
			{/each}
		</div>
	{/if}
</section>
