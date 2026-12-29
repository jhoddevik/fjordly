<script lang="ts">
	import type { Leir } from '#lib/content/types';
	import { tryggLenkje } from '#lib/tryggLenkje';

	let { leir }: { leir: Leir } = $props();
	const href = $derived(tryggLenkje(leir.url));
</script>

<article class="leirrad">
	<div class="leirrad__dato">
		<div class="leirrad__dagar">{leir.dag}</div>
		<div class="leirrad__manad">{leir.manad}</div>
	</div>
	<div class="leirrad__tekst">
		<h3>{leir.namn}</h3>
		<span class="leirrad__kven">{leir.kven}</span>
	</div>
	{#if href}
		<a class="f-knapp" {href}>{leir.knapp}</a>
	{/if}
</article>
