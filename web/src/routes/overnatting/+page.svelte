<script lang="ts">
	import Hyttekort from '#lib/components/Hyttekort.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Overnatting</title>
</svelte:head>

<section class="overnatting-hero">
	<img src="/bilete/hytter.jpg" alt="Hyttene på Fjordly under stor himmel, med plen og furutre framfor" />
	<div class="ramme">
		<div class="overnatting-hero__kort">
			<h1>Sju hytter og hundre senger</h1>
			<p class="f-ingress">For leirar, kyrkjelydshelger, skuleturar og slektstreff. Lei ei hytte eller heile holmen.</p>
			<div>
				<a class="f-knapp" href="/ledige-datoar">Sjå ledige datoar</a>
			</div>
		</div>
	</div>
</section>

<section class="ramme seksjon">
	<div class="hytter-topp">
		<h2 class="f-h2">Hytter med eige kjøken</h2>
		<p class="f-tekst">Her kan gruppa styre seg sjølv, med full kjøkenutrusting og eiga stove. Fem av hyttene på Fjordly er nye og moderne.</p>
	</div>
	<div class="hytter">
		{#each data.items as hytte}
			<Hyttekort {hytte} />
		{/each}
	</div>
	<div>
		<a class="f-lenkje" href="https://www.dropbox.com/s/7g0zf4gz0puiusy/Romplan%20Fjordly%20Ungdomssenter%20%20-%20oppdatert%20juni%202022.docx?dl=0">
			Sjå romfordelinga for alle hyttene
			<img src="/bilete/pil-or.png" alt="" />
		</a>
	</div>
</section>

<section class="ramme">
	<img class="stovebilete" src="/bilete/stove.jpg" alt="Stova i Davik/Stad-hytta med grå sofa og trebord" />
</section>

<section class="band band--rosa">
	<div class="ramme seksjon seksjon--tett">
		<h2 class="f-h2">Kven lagar maten?</h2>
		<div class="matval">
			<div>
				<h3>Vi gjer det</h3>
				<p class="f-tekst">Heilpensjon eller halvpensjon i matsalen. Vi lagar vanleg husmannskost, og selskapsmat når det trengst.</p>
			</div>
			<div>
				<h3>De gjer det sjølve</h3>
				<p class="f-tekst">Lag maten på kjøkenet i hytta. Vi hjelper gjerne til med å kjøpe inn varene, så dei er på plass når de kjem.</p>
			</div>
		</div>
	</div>
</section>

<section class="ramme seksjon vite">
	<h2 class="f-h2">Godt å vite</h2>
	<div class="vite__rader">
		<div class="vite__rad">
			<h3>Tilkomst</h3>
			<p class="f-tekst">Fjordly ligg på ein holme med bilveg til fastlandet. Det er god parkering ved hovudhuset og ved innkøyrsla.</p>
		</div>
		<div class="vite__rad">
			<h3>Tilrettelegging</h3>
			<p class="f-tekst">Anlegget er godt tilrettelagt for gjester med funksjonsnedsetjing.</p>
		</div>
		<div class="vite__rad">
			<h3>Båtar</h3>
			<p class="f-tekst">Kajakkar, kanoar, joller og steadybåtar ligg klare, med redningsvestar til alle.</p>
		</div>
		<div class="vite__rad">
			<h3>Bubil</h3>
			<p class="f-tekst">Vi har ikkje bubilparkering. Fjordsight camping ligg ti minutt unna.</p>
		</div>
	</div>
</section>
