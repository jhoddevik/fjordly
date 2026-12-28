<script lang="ts">
	import { telHref } from '#lib/utils/format';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	const maps = $derived(
		`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
			`${data.settings.street}, ${data.settings.postalCode} ${data.settings.city}`
		)}`
	);
</script>

<svelte:head>
	<title>Kontakt — Fjordly</title>
</svelte:head>

<section class="container mx-auto px-4 py-10 max-w-3xl">
	<h1 class="font-heading text-4xl mb-4">Kontakt</h1>
	<p class="mb-1">{data.settings.name}</p>
	<p>Org.nr. {data.settings.organizationNumber}</p>
	<p>{data.settings.street}</p>
	<p class="mb-4">{data.settings.postalCode} {data.settings.city}</p>
	<p>
		<a class="underline" href={telHref(data.settings.phone)}>{data.settings.phone}</a>
	</p>
	<p class="mb-4">
		<a class="underline" href="mailto:{data.settings.email}">{data.settings.email}</a>
	</p>
	<p class="mb-4">
		<a class="underline" href={maps} target="_blank" rel="noopener noreferrer">Vis på kart</a>
	</p>
	<p>
		<a class="underline" href={data.settings.facebookUrl} target="_blank" rel="noopener noreferrer">Facebook</a>
	</p>
	<p class="mt-6 text-sm">Personnamn og personleg telefon blir ikkje viste før dei er stadfesta.</p>
</section>
