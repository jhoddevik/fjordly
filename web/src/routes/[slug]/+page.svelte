<script lang="ts">
	import Sidebyggjar from '#lib/components/Sidebyggjar.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.side.tittel}</title>
</svelte:head>

<Sidebyggjar side={data.side} {data} />
