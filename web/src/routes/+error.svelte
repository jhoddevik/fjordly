<script lang="ts">
	import { page } from '$app/state';
</script>

<section class="ramme feilside">
	<h1 class="f-tittel">Fann ikkje sida</h1>
	<p class="f-tekst">{page.error?.message || 'Sida finst ikkje.'}</p>
	<a class="f-knapp" href="/">Til framsida</a>
</section>
