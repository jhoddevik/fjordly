<script lang="ts">
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Om Fjordly</title>
</svelte:head>

<section class="container mx-auto px-4 py-10 max-w-3xl">
	<img src="/placeholders/hytter.svg" alt="Plasshaldar: hytter på Fjordly" class="rounded-xl mb-6 w-full" />
	<h1 class="font-heading text-4xl mb-2">{data.page.title}</h1>
	<p class="mb-1">{data.settings.name}</p>
	<p>Org.nr. {data.settings.organizationNumber}</p>
	<p class="mb-6">{data.settings.street}, {data.settings.postalCode} {data.settings.city}</p>
	<div class="prose-fjordly">
		{#each data.page.paragraphs as paragraph}
			<p>{paragraph}</p>
		{/each}
		<h2>Eigar</h2>
		<p>{data.settings.owner}</p>
		<h2>Kven kjem hit</h2>
		<ul>
			<li>Leir for barn og unge</li>
			<li>Konfirmant, kyrkjelyd, skule, familie</li>
			<li>Kurs, samlingar, grupper som leiger</li>
		</ul>
		<h2>Fasilitetar</h2>
		<p>Hovudhus, hytter og uteområde. Sengetal blir ikkje publisert før talet er stadfesta.</p>
	</div>
	<div class="flex flex-wrap gap-3 mt-8">
		<a href="/leirar" class="bg-oransje text-hvit px-5 py-3 rounded-lg font-semibold">Sjå leirar</a>
		<a href="/booking" class="bg-rodbrun text-hvit px-5 py-3 rounded-lg font-semibold">Sjå booking</a>
		<a href="/kontakt" class="underline self-center">Kontakt oss</a>
	</div>
</section>
