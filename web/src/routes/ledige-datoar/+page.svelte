<script lang="ts">
	import Kalender from '#lib/components/Kalender.svelte';
	import Prisoverslag from '#lib/components/Prisoverslag.svelte';
	import Prisrad from '#lib/components/Prisrad.svelte';
	import Valgruppe from '#lib/components/Valgruppe.svelte';
	import type { Leigeval } from '#lib/data/opptatt';
	import { flyttManad, kryssarOpptatt, overslag } from '#lib/kalender';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let kva = $state<Leigeval>('Hus og hytter');
	let mat = $state('De lagar maten');
	let tal = $state('45');
	let ar = $state(2027);
	let manad = $state(0);
	let fra = $state<string | null>('2027-02-12');
	let til = $state<string | null>('2027-02-14');

	const talPersonar = $derived(Math.max(0, Number.parseInt(tal, 10) || 0));
	const rekning = $derived(
		overslag({
			fra,
			til,
			kva,
			mat,
			tal: talPersonar,
			prisar: data.prisar
		})
	);

	const forespurnadHref = $derived.by(() => {
		const params = new URLSearchParams();
		if (fra) params.set('fra', fra);
		if (til || fra) params.set('til', til || fra || '');
		params.set('tal', String(talPersonar || ''));
		params.set('kva', kva);
		params.set('mat', mat);
		return `/forespurnad?${params.toString()}`;
	});

	function velKva(verdi: string) {
		const neste = verdi as Leigeval;
		kva = neste;
		if (fra && kryssarOpptatt(fra, til || fra, neste, data.periodar)) {
			fra = null;
			til = null;
		}
	}

	function velDag(dag: string) {
		if (fra && !til && dag >= fra && !kryssarOpptatt(fra, dag, kva, data.periodar)) {
			til = dag;
			return;
		}
		fra = dag;
		til = null;
	}

	function flytt(steg: number) {
		const neste = flyttManad(ar, manad, steg);
		ar = neste.ar;
		manad = neste.manad;
	}
</script>

<svelte:head>
	<title>Ledige datoar og prisar</title>
</svelte:head>

<section class="ramme kalender-side">
	<div class="kalender-side__intro">
		<h1 class="f-tittel">Finn ein ledig dato</h1>
		<p>Vel datoar og sjå kva det kjem på, om lag. Datoen er dykkar når vi har stadfesta.</p>
		<p>Kalenderen viser ikkje alle bookingar. Berre kjende leirar og Fjordlydagen er merkte som opptekne i denne prototypen.</p>
	</div>
	<div class="kalender-oppsett">
		<div class="kalender-hovud">
			<div class="kalender-gruppe">
				<h2 class="f-h3">Kva vil de leige?</h2>
				<Valgruppe namn="Kva vil de leige?" verdi={kva} val={['Hus og hytter', 'Hovudhuset', 'Hyttene']} onvel={velKva} />
			</div>
			<div class="kalender-nar">
				<div class="kalender-nar__topp">
					<h2 class="f-h3">Når?</h2>
					<div class="kalender-piler">
						<button class="f-pil" type="button" aria-label="Førre månad" onclick={() => flytt(-1)}>‹</button>
						<button class="f-pil" type="button" aria-label="Neste månad" onclick={() => flytt(1)}>›</button>
					</div>
				</div>
				<Kalender {ar} {manad} {kva} {fra} {til} periodar={data.periodar} onvel={velDag} />
				<div class="kalender-teiknforklaring">
					<span class="kalender-teikn"><span aria-hidden="true"></span>Ledig</span>
					<span class="kalender-teikn kalender-teikn--delvis"><span aria-hidden="true"></span>Berre hyttene er ledige</span>
					<span class="kalender-teikn kalender-teikn--opptatt"><span aria-hidden="true">7</span>Opptatt</span>
				</div>
			</div>
			<div class="kalender-val">
				<div class="kalender-gruppe">
					<h2 class="f-h3"><label for="tal">Kor mange?</label></h2>
					<div class="f-felt">
						<input id="tal" type="number" min="1" bind:value={tal} />
					</div>
				</div>
				<div class="kalender-gruppe">
					<h2 class="f-h3">Kven lagar maten?</h2>
					<Valgruppe namn="Kven lagar maten?" verdi={mat} val={['De lagar maten', 'Vi lagar sjølve']} onvel={(verdi) => (mat = verdi)} />
				</div>
			</div>
		</div>
		<Prisoverslag
			nar={rekning.nar}
			kort={rekning.kort}
			klar={rekning.klar}
			linjer={rekning.linjer}
			sum={rekning.sum}
			href={forespurnadHref}
		/>
	</div>
</section>

<section class="band band--rosa">
	<div class="ramme prisar-band">
		<div class="prisar-band__tekst">
			<h2 class="f-h2">Prisar</h2>
			<p class="f-tekst">Same prisar som i overslaget. Spør oss om selskapsmat, eller om de er ei stor gruppe.</p>
		</div>
		<div class="prisar-band__liste f-rader">
			{#each data.prisar as linje}
				<Prisrad {linje} />
			{/each}
		</div>
	</div>
</section>
