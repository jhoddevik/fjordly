<script lang="ts">
	import type { Overslaglinje } from '#lib/kalender';

	let {
		nar,
		kort,
		klar,
		linjer,
		sum,
		href
	}: {
		nar: string;
		kort: string;
		klar: boolean;
		linjer: Overslaglinje[];
		sum: string;
		href: string;
	} = $props();
</script>

<aside class="kalender-sideaside" aria-label="Prisoverslag">
	<div class="f-panel f-mork" aria-live="polite">
		<div>
			<span class="f-tal">{nar}</span>
			<span>{kort}</span>
		</div>
		{#if klar}
			<div class="f-panel__linjer">
				{#each linjer as linje}
					<div class="f-panel__linje">
						<span>{linje.namn}<br />{linje.rekn}</span>
						<strong>{linje.sum}</strong>
					</div>
				{/each}
			</div>
			<div class="f-panel__linje">
				<strong>Om lag</strong>
				<span class="f-tal">{sum}</span>
			</div>
			<p class="f-tekst">Dette er eit overslag. De får endeleg pris i tilbodet, før noko er bestilt.</p>
			<a class="f-knapp f-knapp--rosa" {href}>Send førespurnad</a>
		{/if}
	</div>
</aside>
