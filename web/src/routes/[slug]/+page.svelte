<script lang="ts">
	import { stegaClean } from '@sanity/client/stega';
	import Sidebyggjar from '#lib/components/Sidebyggjar.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const demo = $derived(stegaClean(data.side.slug) === 'demo');
</script>

<svelte:head>
	<title>{data.side.tittel}</title>
	{#if demo}
		<meta name="robots" content="noindex, nofollow" />
	{/if}
</svelte:head>

{#if demo}
	<p class="dummy">Demoside. Dette er døme for redaktørar. Sida er ikkje publisert og ligg ikkje i menyen.</p>
{/if}

<Sidebyggjar side={data.side} {data} />
