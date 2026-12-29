<script lang="ts">
	import { page } from '$app/state';

	let open = $state(false);

	const lenkjer = [
		{ href: '/leirar', tekst: 'Leirar og arrangement' },
		{ href: '/overnatting', tekst: 'Overnatting' },
		{ href: '/selskap', tekst: 'Selskap og møte' },
		{ href: '/ledige-datoar', tekst: 'Ledige datoar' }
	];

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
				<a href={lenkje.href} aria-current={aktiv(lenkje.href) ? 'page' : undefined}>{lenkje.tekst}</a>
			{/each}
			<a class="f-knapp" href="/forespurnad">Send førespurnad</a>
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
				<a
					href={lenkje.href}
					aria-current={aktiv(lenkje.href) ? 'page' : undefined}
					onclick={() => (open = false)}>{lenkje.tekst}</a
				>
			{/each}
			<a class="f-knapp" href="/forespurnad" onclick={() => (open = false)}>Send førespurnad</a>
		</nav>
	{/if}
</header>
