<script lang="ts">
	import { stegaClean } from '@sanity/client/stega';
	import type { Lenkje } from '#lib/content/types';
	import { tryggLenkje } from '#lib/tryggLenkje';

	let { lenkje }: { lenkje?: Lenkje | null } = $props();

	const stil = $derived(stegaClean(lenkje?.stil || 'knapp'));
	const href = $derived(tryggLenkje(lenkje?.href));
</script>

{#if href && lenkje?.tekst}
	{#if stil === 'lenkje'}
		<a class="f-lenkje" {href}>{lenkje.tekst}<img src="/bilete/pil-or.png" alt="" /></a>
	{:else if stil === 'beige'}
		<a class="f-knapp f-knapp--beige" {href}>{lenkje.tekst}</a>
	{:else if stil === 'rosa'}
		<a class="f-knapp f-knapp--rosa" {href}>{lenkje.tekst}</a>
	{:else}
		<a class="f-knapp" {href}>{lenkje.tekst}</a>
	{/if}
{/if}
