<script lang="ts">
	import '../app.css';
	import Topp from '#lib/components/Topp.svelte';
	import Botn from '#lib/components/Botn.svelte';
	import DummyMerke from '#lib/components/DummyMerke.svelte';
	import VisualEditing from '#lib/components/VisualEditing.svelte';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href="/favicon.svg" />
	<meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />
	<title>Fjordly</title>
</svelte:head>

<div class="f-side">
	<Topp lenkjer={data.navigasjon.hovudmeny} />
	<DummyMerke
		show={data.example}
		preview={data.previewEnabled}
		manglarToken={data.previewManglarToken}
		presentation={data.presentation}
	/>
	<main>
		{@render children()}
	</main>
	<Botn settings={data.settings} lenkjer={data.navigasjon.botnlenkjer} />
</div>

<VisualEditing enabled={data.previewEnabled} />
