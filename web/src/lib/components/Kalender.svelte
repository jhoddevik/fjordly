<script lang="ts">
	import type { Leigeval, OpptattPeriode } from '#lib/data/opptatt';
	import {
		MANADER,
		VEKEDAGAR,
		dagEtikett,
		dagarIManad,
		dagstatus,
		isoDag,
		manadstart
	} from '#lib/kalender';

	let {
		ar,
		manad,
		kva,
		fra,
		til,
		periodar,
		onvel
	}: {
		ar: number;
		manad: number;
		kva: Leigeval;
		fra: string | null;
		til: string | null;
		periodar: OpptattPeriode[];
		onvel: (dag: string) => void;
	} = $props();

	const manadar = $derived(
		[0, 1].map((steg) => {
			const dato = new Date(Date.UTC(ar, manad + steg, 1));
			const visAr = dato.getUTCFullYear();
			const visManad = dato.getUTCMonth();
			const dagar = Array.from({ length: dagarIManad(visAr, visManad) }, (_, i) => {
				const nr = i + 1;
				const iso = isoDag(visAr, visManad, nr);
				const status = dagstatus(iso, kva, periodar);
				return {
					nr,
					iso,
					status,
					vald: Boolean(fra && iso >= fra && iso <= (til || fra)),
					etikett: dagEtikett(nr, visManad, status)
				};
			});
			return {
				ar: visAr,
				manad: visManad,
				tomme: manadstart(visAr, visManad),
				dagar
			};
		})
	);
</script>

<div class="kalender-manadar">
	{#each manadar as vis}
		<div class="kalender-manad">
			<h3>{MANADER[vis.manad]} {vis.ar}</h3>
			<div class="f-manad">
				{#each VEKEDAGAR as dag}
					<span class="f-vekedag">{dag}</span>
				{/each}
				{#each Array.from({ length: vis.tomme }) as _}
					<span></span>
				{/each}
				{#each vis.dagar as dag}
					<button
						type="button"
						class={['f-dag', dag.status === 'opptatt' && 'f-dag--opptatt', dag.status === 'delvis' && 'f-dag--delvis']}
						disabled={dag.status !== 'ledig'}
						aria-label={dag.etikett}
						aria-pressed={dag.vald}
						onclick={() => onvel(dag.iso)}
					>
						{dag.nr}
					</button>
				{/each}
			</div>
		</div>
	{/each}
</div>
