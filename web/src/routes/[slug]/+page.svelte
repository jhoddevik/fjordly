<script lang="ts">
	import { audienceLabel, formatDateRange, formatDateTime, registrationOpen, telHref } from '#lib/utils/format';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const item = $derived(data.arrangement);
	const canRegister = $derived(
		item.arrangor === 'acta' && registrationOpen(item.registrationDeadline, item.externalRegistrationUrl)
	);
</script>

<svelte:head>
	<title>{item.title} — Fjordly</title>
</svelte:head>

<article class="pb-40 md:pb-12">
	<img src={item.image} alt={item.imageAlt} class="w-full h-64 md:h-80 object-cover" />
	<div class="container mx-auto px-4 py-8 max-w-4xl">
		<p class="text-rodbrun mb-2">{item.arrangor === 'acta' ? 'Acta / Normisjon Sogn og Fjordane' : 'Fjordly'}</p>
		<h1 class="font-heading text-4xl mb-3">{item.title}</h1>
		<p class="mb-6">{formatDateRange(item.startDate, item.endDate)} · Fjordly ungdomssenter</p>

		<dl class="bg-hvit rounded-xl p-6 grid sm:grid-cols-2 gap-4 mb-8">
			<div>
				<dt class="text-sm text-gray">Når</dt>
				<dd>{formatDateTime(item.startDate)} – {formatDateTime(item.endDate)}</dd>
			</div>
			<div>
				<dt class="text-sm text-gray">Alder</dt>
				<dd>{audienceLabel(item) || 'Sjå leirsida hos Acta'}</dd>
			</div>
			<div>
				<dt class="text-sm text-gray">Frist</dt>
				<dd>{item.registrationDeadline ? formatDateTime(item.registrationDeadline) : 'Sjå påmeldingssida'}</dd>
			</div>
			<div>
				<dt class="text-sm text-gray">Pris</dt>
				<dd>{item.priceInfo || 'Sjå pris på leirsida'}</dd>
			</div>
			{#if item.firstTimeFree}
				<div>
					<dt class="text-sm text-gray">Første gong</dt>
					<dd>Døme: første gong på Fjordly-leir kan vere gratis. Stadfest per leir.</dd>
				</div>
			{/if}
			<div>
				<dt class="text-sm text-gray">Leiar</dt>
				<dd>{item.leaderPhone || 'Leiartelefon kjem når nummeret er stadfesta.'}</dd>
			</div>
			<div class="sm:col-span-2">
				<dt class="text-sm text-gray">Betaling</dt>
				<dd>{item.paymentInfo || 'Betaling skjer hos Acta, slik leiren seier. Fjordly tek ikkje imot betaling.'}</dd>
			</div>
		</dl>

		<section class="prose-fjordly mb-8">
			<h2 class="font-heading text-2xl mb-3">Om leiren</h2>
			{#each item.description as paragraph}
				<p>{paragraph}</p>
			{/each}
		</section>

		<section class="prose-fjordly mb-8">
			<h2 class="font-heading text-2xl mb-3">På denne leiren</h2>
			<ul>
				<li>Alder / klasse: {audienceLabel(item) || 'står på påmeldingssida'}</li>
				<li>Pris: {item.priceInfo || 'står på leirsida'}</li>
				<li>Leiartelefon: {item.leaderPhone || 'ikkje lagd inn enno'}</li>
			</ul>
			{#each item.practicalInfo as paragraph}
				<p>{paragraph}</p>
			{/each}
			<p><a href="/praktisk">Innsjekk, henting og telefon — felles praktisk side</a></p>
		</section>

		{#if item.arrangor === 'acta'}
			<section class="bg-hvit rounded-xl p-6">
				<h2 class="font-heading text-2xl mb-3">Meld deg på</h2>
				{#if canRegister}
					<p class="mb-4">Påmeldinga skjer hos Acta på pameldinger.no.</p>
					<a
						href={item.externalRegistrationUrl}
						class="inline-flex bg-oransje text-hvit px-5 py-3 rounded-lg font-semibold"
						target="_blank"
						rel="noopener noreferrer"
					>
						Gå til påmelding
					</a>
					<p class="mt-4">Føresett, alder og allergi blir fylt ut der.</p>
					<p>Acta sine reglar på pameldinger.no avgjer kven som kan melde seg på, og om fleire kan meldast på saman. Fjordly set ikkje eiga aldersgrense.</p>
					<p>Betaling skjer hos Acta. Fjordly tek ikkje imot betaling.</p>
				{:else}
					<p>Påmeldinga er stengd, eller lenkja manglar.</p>
					<p>
						Kontakt:
						<a href={telHref(data.settings.phone)}>{data.settings.phone}</a>
						·
						<a href="mailto:{data.settings.email}">{data.settings.email}</a>
					</p>
				{/if}
			</section>
		{/if}
	</div>
</article>

{#if canRegister}
	<div class="md:hidden fixed bottom-0 inset-x-0 bg-beige border-t border-burgunder/10 p-3">
		<a
			href={item.externalRegistrationUrl}
			class="block text-center bg-oransje text-hvit px-5 py-3 rounded-lg font-semibold"
			target="_blank"
			rel="noopener noreferrer"
		>
			Meld deg på
		</a>
		<p class="text-center text-sm mt-1">Opnar pameldinger.no</p>
	</div>
{/if}
