<script lang="ts">
	import { telHref } from '#lib/utils/format';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Praktisk info — Fjordly</title>
</svelte:head>

<section class="container mx-auto px-4 py-10 max-w-3xl">
	<h1 class="font-heading text-4xl mb-4">{data.page.title}</h1>
	<p class="mb-6">
		Telefon:
		<a class="underline" href={telHref(data.settings.phone)}>{data.settings.phone}</a>
	</p>
	<div class="prose-fjordly">
		<h2>Innsjekk</h2>
		<p>Felles tekst om oppmøte må godkjennast. Adresse: {data.settings.street}, {data.settings.postalCode} {data.settings.city}.</p>
		<h2>Henting</h2>
		<p>Felles tekst om henting må godkjennast før lansering.</p>
		<h2>Telefon</h2>
		<p>Felles telefon for føresette: {data.settings.phone}. Leiartelefon for den einskilde leiren står på leirsida.</p>
		<h2>Betaling</h2>
		<p>Betaling skjer hos Acta, slik leiren seier. Fjordly tek ikkje imot betaling på denne sida.</p>
		<h2>Alder og pris</h2>
		<p>Står på kvar leir. <a href="/leirar">Sjå leirar</a></p>
		<h2>SMS-varsel</h2>
		<p>
			Vil du ha SMS om leir for barn og unge?
			<a href={data.settings.smsAlertUrl} target="_blank" rel="noopener noreferrer">Lenkje til pameldinger.no</a>
		</p>
	</div>
	<p class="mt-8">
		<a href="/kontakt" class="bg-oransje text-hvit px-5 py-3 rounded-lg font-semibold">Kontakt Fjordly</a>
	</p>
</section>
