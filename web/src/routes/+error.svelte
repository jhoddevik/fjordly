<script lang="ts">
	import { page } from '$app/state';
</script>

<section class="container mx-auto px-4 py-16 max-w-xl">
	<h1 class="font-heading text-4xl mb-4">Fann ikkje sida</h1>
	<p class="mb-6">{page.error?.message || 'Sida finst ikkje.'}</p>
	<a href="/" class="text-oransje font-semibold">Til forsida</a>
</section>
