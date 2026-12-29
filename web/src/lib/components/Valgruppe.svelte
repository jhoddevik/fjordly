<script lang="ts">
	let {
		namn,
		verdi,
		val,
		beige = false,
		onvel
	}: {
		namn: string;
		verdi: string;
		val: string[];
		beige?: boolean;
		onvel: (verdi: string) => void;
	} = $props();
</script>

<div class="f-valgruppe" role="group" aria-label={namn}>
	{#each val as alternativ}
		<button
			type="button"
			class={['f-val', beige && 'f-val--beige']}
			aria-pressed={verdi === alternativ}
			onclick={() => onvel(alternativ)}
		>
			{alternativ}
		</button>
	{/each}
</div>
