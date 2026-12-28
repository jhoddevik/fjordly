<script lang="ts">
	import { formatDate } from '#lib/utils/format';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Aktuelt — Fjordly</title>
</svelte:head>

<section class="container mx-auto px-4 py-10">
	<h1 class="font-heading text-4xl mb-6">Aktuelt</h1>
	{#if data.items.length === 0}
		<p>Ingen saker er lagt ut enno.</p>
	{:else}
		<div class="space-y-4">
			{#each data.items as item}
				<article class="bg-hvit rounded-xl p-6 shadow">
					<p class="text-sm text-gray">{formatDate(item.publishedAt)}</p>
					<h2 class="font-heading text-2xl mb-2">{item.title}</h2>
					<p class="mb-3">{item.ingress}</p>
					<a href="/aktuelt/{item.slug}" class="text-oransje font-semibold">Les meir</a>
				</article>
			{/each}
		</div>
	{/if}
</section>
