<script lang="ts">
	import { stegaClean } from '@sanity/client/stega';
	import type { Leir } from '#lib/content/types';

	let { leir }: { leir: Leir } = $props();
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
	<a class="f-knapp" href={stegaClean(leir.url)}>{leir.knapp}</a>
</article>
