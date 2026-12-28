<script lang="ts">
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.stilling.title} — Fjordly</title>
</svelte:head>

<section class="container mx-auto px-4 py-10 max-w-3xl">
	<h1 class="font-heading text-4xl mb-4">{data.stilling.title}</h1>
	{#if data.stilling.ingress}
		<p class="mb-4">{data.stilling.ingress}</p>
	{/if}
	<div class="prose-fjordly">
		{#each data.stilling.content as paragraph}
			<p>{paragraph}</p>
		{/each}
	</div>
</section>
