<script lang="ts">
	import { page } from '$app/state';
	import { stegaClean } from '@sanity/client/stega';
	import Felt from '#lib/components/Felt.svelte';
	import Valgruppe from '#lib/components/Valgruppe.svelte';
	import type { Seksjon, SiteSettings } from '#lib/content/types';
	import type { Leigeval } from '#lib/data/opptatt';
	import { tryggLenkje } from '#lib/tryggLenkje';

	let { seksjon, settings }: { seksjon: Seksjon; settings: SiteSettings } = $props();

	const typar = ['Konfirmasjon', 'Minnesamvær', 'Anna selskap', 'Leir eller gruppetur', 'Kurs eller møte'];
	const nattval = ['Ja', 'Nei', 'Nokre av oss'];
	const matval = ['De lagar maten', 'Vi lagar sjølve', 'Veit ikkje enno'];
	const leigeval = ['Hus og hytter', 'Hovudhuset', 'Hyttene'];

	function startverdi(nokkel: string, fallback: string): string {
		return page.url.searchParams.get(nokkel) || fallback;
	}

	const startKva = startverdi('kva', '');
	const startMat = startverdi('mat', 'De lagar maten');

	let type = $state(startKva ? 'Leir eller gruppetur' : 'Konfirmasjon');
	let natt = $state(startKva === 'Hovudhuset' ? 'Nei' : startKva ? 'Ja' : 'Nei');
	let mat = $state(matval.includes(startMat) ? startMat : 'De lagar maten');
	let kva = $state(leigeval.includes(startKva) ? startKva : 'Hus og hytter');
	let fra = $state(startverdi('fra', ''));
	let til = $state(startverdi('til', ''));
	let tal = $state(startverdi('tal', '45'));
	let namn = $state('');
	let telefon = $state('');
	let epost = $state('');
	let meir = $state('');
	let sendt = $state(false);
	let lagra = $state(false);
	let feil = $state('');
	let sender = $state(false);

	const talPersonar = $derived(Number.parseInt(tal, 10) || 0);
	const telefonLenkje = $derived(stegaClean(settings.phone || '').replace(/\s/g, ''));
	const epostLenkje = $derived(stegaClean(settings.email || ''));
	const telefonHref = $derived(telefonLenkje ? tryggLenkje(`tel:+47${telefonLenkje}`) : null);
	const epostHref = $derived(epostLenkje ? tryggLenkje(`mailto:${epostLenkje}`) : null);

	const rom = $derived.by(() => {
		let tekst = 'Skriv kor mange de blir, så ser du kva rom som passar.';
		if (talPersonar > 250) tekst = 'Så mange har vi ikkje sitjeplass til inne. Ring oss, så ser vi på det saman.';
		else if (talPersonar > 80) tekst = 'Med skyvedørene opne har vi plass til om lag 250 ved borda.';
		else if (talPersonar > 25) tekst = 'Matsalen har plass til om lag 80 og passar godt for dykk.';
		else if (talPersonar > 0) tekst = 'Peisestova har sofaplass til 25 og passar godt for dykk.';
		if (natt === 'Ja' && talPersonar > 100) tekst += ' Sengetalet er [TAL SENGER].';
		return tekst;
	});

	const valNatt = $derived(
		({ Ja: 'Med overnatting', Nei: 'Utan overnatting', 'Nokre av oss': 'Overnatting for nokre' } as Record<string, string>)[natt]
	);
	const valMat = $derived(
		({
			'De lagar maten': 'Mat frå kjøkenet på Fjordly',
			'Vi lagar sjølve': 'Lagar maten sjølve',
			'Veit ikkje enno': 'Mat er ikkje avklart'
		} as Record<string, string>)[mat]
	);

	async function send(event: SubmitEvent) {
		event.preventDefault();
		feil = '';
		if (!fra || !til || !namn.trim() || !telefon.trim() || !epost.trim()) {
			feil = 'Fyll ut datoar, namn, telefon og e-post.';
			return;
		}
		if (til < fra) {
			feil = 'Til-dato må vere same dag eller etter frå-dato.';
			return;
		}
		sender = true;
		try {
			const svar = await fetch('/api/forespurnad', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify({
					type,
					dateFrom: fra,
					dateTo: til,
					people: tal,
					overnight: natt,
					rental: kva,
					food: mat,
					contactName: namn,
					phone: telefon,
					email: epost,
					notes: meir
				})
			});
			const data = (await svar.json()) as { ok?: boolean; stored?: boolean; message?: string };
			if (!svar.ok || !data.ok) {
				feil = data.message || 'Førespurnaden vart ikkje send.';
				return;
			}
			lagra = Boolean(data.stored);
			sendt = true;
		} catch {
			feil = `Førespurnaden vart ikkje send. Ring ${settings.phone}.`;
		} finally {
			sender = false;
		}
	}
</script>

<div class="ramme skjema-side">
	{#if sendt}
		<div class="takk">
			<img src="/bilete/hjarte-or.png" alt="" />
			<h1 class="f-tittel">Takk, vi har fått førespurnaden</h1>
			<p>Vi tek kontakt med ledig dato, forslag og pris. Hastar det, ring {settings.phone}.</p>
			<p>Dette er ikkje ei stadfesting av ledig plass, og det er ikkje teke imot betaling.</p>
			{#if !lagra}
				<p>Førespurnaden er motteken. Fjordly tek kontakt.</p>
			{/if}
			<button class="f-knapp f-knapp--beige" type="button" onclick={() => (sendt = false)}>Tilbake til skjemaet</button>
		</div>
	{:else}
		<div class="skjema-oppsett">
			<form class="skjema" onsubmit={send}>
				<div class="skjema__intro">
					<h1 class="f-tittel">{seksjon.tittel || 'Send førespurnad'}</h1>
					<p>{seksjon.ingress || 'Fortel litt om planane, så får du eit tilbod frå oss. Du bind deg ikkje til noko.'}</p>
					<p>
						{seksjon.regel ||
							'Fjordly stadfestar kvar førespurnad. Skjemaet lovar ikkje ledig plass og tek ikkje imot betaling.'}
					</p>
				</div>
				<section>
					<h2 class="f-h3">Kva gjeld det?</h2>
					<Valgruppe namn="Kva gjeld det?" verdi={type} val={typar} onvel={(verdi) => (type = verdi)} />
				</section>
				<section>
					<h2 class="f-h3">Når, og kor mange?</h2>
					<div class="felt-rutenett">
						<Felt id="fra" label="Frå dato" type="date" bind:value={fra} />
						<Felt id="til" label="Til dato" type="date" bind:value={til} />
						<Felt id="tal" label="Kor mange blir de?" type="number" min="1" bind:value={tal} />
					</div>
				</section>
				<section>
					<h2 class="f-h3">Kva vil de leige?</h2>
					<Valgruppe namn="Kva vil de leige?" verdi={kva} val={leigeval} onvel={(verdi) => (kva = verdi as Leigeval)} />
				</section>
				<section>
					<h2 class="f-h3">Skal de overnatte?</h2>
					<Valgruppe namn="Skal de overnatte?" verdi={natt} val={nattval} onvel={(verdi) => (natt = verdi)} />
				</section>
				<section>
					<h2 class="f-h3">Kva med maten?</h2>
					<Valgruppe namn="Kva med maten?" verdi={mat} val={matval} onvel={(verdi) => (mat = verdi)} />
				</section>
				<section>
					<h2 class="f-h3">Kven er du?</h2>
					<div class="felt-rutenett felt-rutenett--kontakt">
						<Felt id="namn" label="Namn" autocomplete="name" bind:value={namn} />
						<Felt id="tlf" label="Telefon" type="tel" autocomplete="tel" bind:value={telefon} />
						<Felt id="epost" label="E-post" type="email" autocomplete="email" bind:value={epost} />
					</div>
					<Felt id="meir" label="Noko meir vi bør vite?" type="textarea" rows={4} bind:value={meir} />
				</section>
				{#if feil}
					<p class="skjemafeil" role="alert">{feil}</p>
				{/if}
				<div>
					<button class="f-knapp f-knapp--send" type="submit" disabled={sender}>Send førespurnad</button>
				</div>
			</form>
			<aside class="skjema-sideaside" aria-label="Oppsummering">
				<div class="oppsummering f-mork" aria-live="polite">
					<div class="oppsummering__type">{type}</div>
					<div class="oppsummering__linjer">
						{talPersonar ? `${talPersonar} ${talPersonar === 1 ? 'person' : 'personar'}` : 'Ukjent tal personar'}<br />
						{kva}<br />
						{valNatt}<br />
						{valMat}
						{#if fra && til}<br />{fra} – {til}{/if}
					</div>
					<div class="oppsummering__rom">{rom}</div>
				</div>
				<div class="kontaktblokk">
					<p>Vil du heller snakke med nokon?</p>
					{#if settings.phone && telefonHref}
						<a class="kontaktblokk__telefon" href={telefonHref}>{settings.phone}</a>
					{/if}
					{#if settings.email && epostHref}
						<a href={epostHref}>{settings.email}</a>
					{/if}
				</div>
			</aside>
		</div>
	{/if}
</div>
