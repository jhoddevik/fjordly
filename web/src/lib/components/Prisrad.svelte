<script lang="ts">
	import { prisTekst, type Prislinje } from '#lib/data/prisar';

	let { linje }: { linje: Prislinje } = $props();
</script>

<div class="f-rad">
	<span class="f-h3 f-rad__namn">{linje.namn}</span>
	<span class="f-rad__info">{linje.eining}</span>
	<strong class="prisrad__pris">{prisTekst(linje.kroner)}</strong>
</div>
