<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Fjordly, framside</title>
</svelte:head>

<section class="hero">
	<div class="hero__tekst hero__tekst--oransje">
		<h1>Ein himmelsk leirstad i Nordfjord</h1>
		<p class="hero__ingress">Kom på leir, lei hytter til gruppa di, eller samle familien til dei store dagane.</p>
		<div class="knapperad">
			<a class="f-knapp" href="/forespurnad">Send førespurnad</a>
			<a class="f-knapp f-knapp--beige" href="/leirar">Sjå leirane</a>
		</div>
	</div>
	<div class="hero__bilete hero__bilete--framside">
		<img src="/bilete/fly.jpg" alt="Fjordly sett frå lufta, med hovudhuset, hyttene og Nordfjorden bak" />
	</div>
</section>

<section class="ramme seksjon">
	<h2 class="f-h2">Kva vil du bruke Fjordly til?</h2>
	<div class="vegar">
		<div class="veg">
			<img class="f-bilete" src="/bilete/vinter.jpg" alt="Snødekt holme og badebrygge ved fjorden" />
			<h3>Vere med på leir</h3>
			<p class="f-tekst">Acta har leirar for barn og unge her gjennom heile året, frå fireåringar med følgje til tenåringar.</p>
			<a class="f-lenkje" href="/leirar">Sjå leirar og arrangement<img src="/bilete/pil-or.png" alt="" /></a>
		</div>
		<div class="veg">
			<img class="f-bilete bilete-rett" src="/bilete/hytter.jpg" alt="Dei grå hyttene på Fjordly med plenen framfor" />
			<h3>Overnatte med gruppa</h3>
			<p class="f-tekst">Sju hytter med om lag 100 sengeplassar. Lag maten sjølve, eller la kjøkenet vårt gjere det.</p>
			<a class="f-lenkje" href="/overnatting">Sjå hyttene<img src="/bilete/pil-or.png" alt="" /></a>
		</div>
		<div class="veg">
			<img class="f-bilete f-bilete--venstre" src="/bilete/dekka.jpg" alt="Langbord dekte til selskap, med utsikt mot fjorden" />
			<h3>Samle folk til selskap</h3>
			<p class="f-tekst">Konfirmasjon, minnesamvær, kurs eller årsmøte. Vi dekkjer til, og fjorden ligg rett utanfor vindauget.</p>
			<a class="f-lenkje" href="/selskap">Sjå lokala<img src="/bilete/pil-or.png" alt="" /></a>
		</div>
	</div>
</section>

<section class="neste f-mork">
	<div class="ramme seksjon">
		<h2 class="f-h2">Neste på Fjordly</h2>
		<div class="f-rader">
			{#each data.leirar as leir}
				<a class="neste__rad" href="/leirar">
					<span class="neste__dato">{leir.framsidedato} <span>{leir.framsidemanad}</span></span>
					<span class="neste__namn">{leir.namn}</span>
					<span class="neste__info">{leir.frammeinfo || leir.kven}</span>
				</a>
			{/each}
		</div>
		<div>
			<a class="f-knapp f-knapp--rosa" href="/leirar">Alle leirar og arrangement</a>
		</div>
	</div>
</section>

<section class="holme">
	<div class="holme__bilete">
		<img src="/bilete/holme.jpg" alt="Flyfoto av holmen Fjordly ligg på, med skog rundt og veg inn til land" />
	</div>
	<div class="holme__tekst">
		<h2 class="f-h2">Ein holme å boltre seg på</h2>
		<p>Ute finn du kajakkar, kanoar, joller og steadybåtar, badebrygge, fotballbane, sandvolleyball og bålplass.</p>
		<p>Inne er det biljard, bordtennis, jakkolo, brettspel, piano og gitar. Og når det er nok lyd, er bønehytta open på kvardagar mellom 10 og 19.</p>
	</div>
</section>

<section class="band band--oransje">
	<div class="ramme band__rad">
		<img class="band__symbol" src="/bilete/hjarte-bu.png" alt="" />
		<div class="band__tekst">
			<h2 class="f-h2">Bygd av folket i fjorden</h2>
			<p class="f-ingress">Frivillige lagar mat, vaskar, snekrar, ber og leier leir. Bli med nokre timar i året, eller gje ei gåve på Vipps 506518.</p>
			<div class="knapperad">
				<a class="f-knapp" href="mailto:fjordly@normisjon.no">Bli frivillig</a>
				<a class="f-knapp f-knapp--beige" href="https://normisjon.profundo.no/gi_normisjonsof">Gje ei gåve</a>
			</div>
		</div>
	</div>
</section>
