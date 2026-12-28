<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import Navigation from '#lib/components/Navigation.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import ExampleNotice from '#lib/components/ExampleNotice.svelte';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Fjordly</title>
</svelte:head>

<div class="min-h-screen flex flex-col">
	<Navigation
		shortName={data.settings.shortName}
		mainMenu={data.mainMenu}
		moreMenu={data.moreMenu}
		stillingVisible={data.stillingVisible}
	/>
	<ExampleNotice show={data.example} />
	<main class="flex-grow">
		{@render children()}
	</main>
	<Footer settings={data.settings} stillingVisible={data.stillingVisible} />
</div>
