<script lang="ts">
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Bli frivillig — Fjordly</title>
</svelte:head>

<section class="container mx-auto px-4 py-10 max-w-3xl">
	<h1 class="font-heading text-4xl mb-4">{data.page.title}</h1>
	<div class="prose-fjordly">
		{#each data.page.paragraphs as paragraph}
			<p>{paragraph}</p>
		{/each}
	</div>
	<p class="mt-6">
		<a href="/kontakt" class="bg-oransje text-hvit px-5 py-3 rounded-lg font-semibold">Kontakt Fjordly</a>
	</p>
</section>
