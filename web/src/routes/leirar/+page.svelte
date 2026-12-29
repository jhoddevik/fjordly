<script lang="ts">
	import Leirrad from '#lib/components/Leirrad.svelte';
	import Valgruppe from '#lib/components/Valgruppe.svelte';
	import type { Leirgruppe } from '#lib/content/types';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let filter = $state('Alle');

	const grupper: Record<string, Leirgruppe | 'alle'> = {
		Alle: 'alle',
		Barn: 'barn',
		Ungdom: 'ungdom',
		Vaksne: 'vaksen'
	};

	const synlege = $derived(
		data.items.filter((leir) => grupper[filter] === 'alle' || leir.gruppe === grupper[filter])
	);
</script>

<svelte:head>
	<title>Leirar og arrangement</title>
</svelte:head>

<section class="hero hero--leir">
	<div class="hero__tekst hero__tekst--burgunder">
		<h1>Leirar og arrangement</h1>
		<p class="hero__ingress">Vener, bål, song og Bibel, og ein fjord som ventar utanfor døra.</p>
	</div>
	<div class="hero__bilete hero__bilete--leir">
		<img src="/bilete/vinter.jpg" alt="Vinterdag ved badebrygga på Fjordly" />
	</div>
</section>

<section class="ramme seksjon seksjon--tett">
	<div class="filterrad">
		<h2 class="f-h2">Kven skal på leir?</h2>
		<Valgruppe namn="Kven skal på leir?" verdi={filter} val={['Alle', 'Barn', 'Ungdom', 'Vaksne']} beige onvel={(verdi) => (filter = verdi)} />
	</div>
	<div class="leirliste">
		{#each synlege as leir}
			<Leirrad {leir} />
		{:else}
			<p class="tom-liste">Ingen arrangement i dette utvalet.</p>
		{/each}
	</div>
	<p class="f-tekst">Du kan alltid vere med som vaksenfølgje. Vi har gjerne bruk for ei hand på kjøkenet eller i leirlaget òg.</p>
</section>

<section class="band band--oransje">
	<div class="ramme band__rad">
		<img class="band__symbol band__symbol--folk" src="/bilete/folk-bu.png" alt="" />
		<div class="band__tekst">
			<h2 class="f-h2">Få SMS når påmeldinga opnar</h2>
			<p class="f-ingress">Vel om du vil ha varsel om leirar for barn og unge, eller om Fjordlydagar, basar og anna som skjer.</p>
			<div class="knapperad">
				<a class="f-knapp" href="https://pameldinger.no/e/ucugfy">Varsel om leir</a>
				<a class="f-knapp f-knapp--beige" href="https://pameldinger.no/e/nnoirs">Varsel om andre arrangement</a>
			</div>
		</div>
	</div>
</section>

<section class="ramme seksjon seksjon--tett">
	<h2 class="f-h2">Skal gruppa di ha eigen leir?</h2>
	<div class="hytter-topp">
		<p class="f-tekst">Konfirmantleir, kyrkjelydshelg eller skuletur: Fjordly har sengene, salane, maten og båtane. De kjem med programmet.</p>
		<a class="f-knapp" href="/overnatting">Sjå overnatting</a>
	</div>
</section>
