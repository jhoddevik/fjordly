<script lang="ts">
	import { page } from '$app/state';
	import type { NavLenkje } from '#lib/content/types';
	import { tryggLenkje } from '#lib/tryggLenkje';

	let { lenkjer }: { lenkjer: NavLenkje[] } = $props();
	let open = $state(false);

	function hrefAv(lenkje: NavLenkje): string | null {
		return tryggLenkje(lenkje.href);
	}

	function aktiv(href: string): boolean {
		return page.url.pathname === href;
	}
</script>

<header class="topp">
	<div class="ramme topp__rad">
		<a class="topp__logo" href="/" aria-label="Fjordly, til framsida">
			<img src="/bilete/fjordly-logo-oransje.svg" alt="" width="223" height="60" />
		</a>
		<nav class="hovudmeny" aria-label="Hovudmeny">
			{#each lenkjer as lenkje}
				{#if hrefAv(lenkje)}
					{#if lenkje.knapp}
						<a class="f-knapp" href={hrefAv(lenkje)}>{lenkje.tekst}</a>
					{:else}
						<a href={hrefAv(lenkje)} aria-current={aktiv(hrefAv(lenkje) || '') ? 'page' : undefined}>{lenkje.tekst}</a>
					{/if}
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
				{#if hrefAv(lenkje)}
					{#if lenkje.knapp}
						<a class="f-knapp" href={hrefAv(lenkje)} onclick={() => (open = false)}>{lenkje.tekst}</a>
					{:else}
						<a
							href={hrefAv(lenkje)}
							aria-current={aktiv(hrefAv(lenkje) || '') ? 'page' : undefined}
							onclick={() => (open = false)}>{lenkje.tekst}</a
						>
					{/if}
				{/if}
			{/each}
		</nav>
	{/if}
</header>
