<script lang="ts">
	import type { Arrangement } from '#lib/content/types';
	import { audienceLabel, formatDateRange } from '#lib/utils/format';

	let { item }: { item: Arrangement } = $props();
</script>

<article class="bg-hvit rounded-xl shadow-md overflow-hidden flex flex-col">
	<img src={item.image} alt={item.imageAlt} class="h-44 w-full object-cover" />
	<div class="p-5 flex flex-col gap-2 flex-1">
		<p class="text-sm uppercase tracking-wide text-rodbrun">
			{item.arrangor === 'acta' ? 'Acta' : 'Fjordly'} · {item.arrangementType}
		</p>
		<h3 class="font-heading text-2xl">{item.title}</h3>
		<p>{formatDateRange(item.startDate, item.endDate)}</p>
		<p>{audienceLabel(item) || 'Sjå alder på leirsida'}</p>
		{#if item.priceInfo}
			<p class="text-rodbrun">{item.priceInfo}</p>
		{:else}
			<p>Sjå pris på leirsida</p>
		{/if}
		<a href="/{item.slug}" class="mt-auto inline-flex text-oransje font-semibold hover:text-rodbrun">Les meir</a>
	</div>
</article>
