<script lang="ts">
	import '../app.css';
	import Topp from '#lib/components/Topp.svelte';
	import Botn from '#lib/components/Botn.svelte';
	import DummyMerke from '#lib/components/DummyMerke.svelte';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href="/favicon.svg" />
	<title>Fjordly</title>
</svelte:head>

<div class="f-side">
	<Topp />
	<DummyMerke show={data.example} />
	<main>
		{@render children()}
	</main>
	<Botn settings={data.settings} />
</div>
