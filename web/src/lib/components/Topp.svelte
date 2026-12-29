<script lang="ts">
	import { page } from '$app/state';
	import { stegaClean } from '@sanity/client/stega';
	import type { NavLenkje } from '#lib/content/types';

	let { lenkjer }: { lenkjer: NavLenkje[] } = $props();
	let open = $state(false);

	function aktiv(href: string): boolean {
		return page.url.pathname === stegaClean(href);
	}
</script>

<header class="topp">
	<div class="ramme topp__rad">
		<a class="topp__logo" href="/" aria-label="Fjordly, til framsida">
			<img src="/bilete/fjordly-logo-oransje.svg" alt="" width="223" height="60" />
		</a>
		<nav class="hovudmeny" aria-label="Hovudmeny">
			{#each lenkjer as lenkje}
				{#if lenkje.knapp}
					<a class="f-knapp" href={stegaClean(lenkje.href)}>{lenkje.tekst}</a>
				{:else}
					<a href={stegaClean(lenkje.href)} aria-current={aktiv(lenkje.href) ? 'page' : undefined}>{lenkje.tekst}</a>
				{/if}
			{/each}
		</nav>
		<button
			class="menyknapp"
			type="button"
			aria-expanded={open}
			aria-controls="mobilmeny"
			onclick={() => (open = !open)}
		>
			{open ? 'Lukk' : 'Meny'}
		</button>
	</div>
	{#if open}
		<nav id="mobilmeny" class="mobilmeny mobilmeny--open" aria-label="Mobilmeny">
			{#each lenkjer as lenkje}
				{#if lenkje.knapp}
					<a class="f-knapp" href={stegaClean(lenkje.href)} onclick={() => (open = false)}>{lenkje.tekst}</a>
				{:else}
					<a
						href={stegaClean(lenkje.href)}
						aria-current={aktiv(lenkje.href) ? 'page' : undefined}
						onclick={() => (open = false)}>{lenkje.tekst}</a
					>
				{/if}
			{/each}
		</nav>
	{/if}
</header>
