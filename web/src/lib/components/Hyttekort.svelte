<script lang="ts">
	import type { Hytte } from '#lib/content/types';

	let { hytte }: { hytte: Hytte } = $props();
</script>

<article class="f-kort hyttekort">
	<h3 class="f-h3">{hytte.namn}</h3>
	<p class="f-tekst">{hytte.tekst}</p>
	<strong>{hytte.senger}</strong>
</article>
