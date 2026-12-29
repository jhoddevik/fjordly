<script lang="ts">
	import type { Lenkje } from '#lib/content/types';

	let { lenkje }: { lenkje?: Lenkje | null } = $props();

	const stil = $derived(lenkje?.stil || 'knapp');
</script>

{#if lenkje?.href && lenkje.tekst}
	{#if stil === 'lenkje'}
		<a class="f-lenkje" href={lenkje.href}>{lenkje.tekst}<img src="/bilete/pil-or.png" alt="" /></a>
	{:else if stil === 'beige'}
		<a class="f-knapp f-knapp--beige" href={lenkje.href}>{lenkje.tekst}</a>
	{:else if stil === 'rosa'}
		<a class="f-knapp f-knapp--rosa" href={lenkje.href}>{lenkje.tekst}</a>
	{:else}
		<a class="f-knapp" href={lenkje.href}>{lenkje.tekst}</a>
	{/if}
{/if}
