<script lang="ts">
	import { formatDate } from '#lib/utils/format';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.item.title} — Fjordly</title>
</svelte:head>

<article class="container mx-auto px-4 py-10 max-w-3xl">
	<p class="text-sm text-gray">{formatDate(data.item.publishedAt)}</p>
	<h1 class="font-heading text-4xl mb-4">{data.item.title}</h1>
	<img src={data.item.image} alt={data.item.imageAlt} class="rounded-xl mb-6 w-full" />
	<div class="prose-fjordly">
		{#each data.item.content as paragraph}
			<p>{paragraph}</p>
		{/each}
	</div>
</article>
