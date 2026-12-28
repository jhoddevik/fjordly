<script lang="ts">
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Gi gåve — Fjordly</title>
</svelte:head>

<section class="container mx-auto px-4 py-10 max-w-3xl">
	<h1 class="font-heading text-4xl mb-4">{data.page.title}</h1>
	<div class="prose-fjordly">
		{#each data.page.paragraphs as paragraph}
			<p>{paragraph}</p>
		{/each}
	</div>
	{#if data.settings.vippsNumber}
		<p class="mt-6 font-heading text-3xl">Vipps #{data.settings.vippsNumber}</p>
	{/if}
	<p class="mt-4">
		<a
			href={data.settings.giftUrl}
			class="bg-oransje text-hvit px-5 py-3 rounded-lg font-semibold"
			target="_blank"
			rel="noopener noreferrer"
		>
			Gi gåve via Profundo
		</a>
	</p>
</section>
