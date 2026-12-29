<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';

	let {
		id,
		label,
		type = 'text',
		value = $bindable(''),
		autocomplete,
		min,
		rows
	}: {
		id: string;
		label: string;
		type?: string;
		value?: string;
		autocomplete?: HTMLInputAttributes['autocomplete'];
		min?: string;
		rows?: number;
	} = $props();
</script>

<div class="f-felt">
	<label for={id}>{label}</label>
	{#if type === 'textarea'}
		<textarea {id} {rows} bind:value></textarea>
	{:else}
		<input {id} {type} {autocomplete} {min} bind:value />
	{/if}
</div>
