<script lang="ts">
	import { stegaClean } from '@sanity/client/stega';
	import type { NavLenkje, SiteSettings } from '#lib/content/types';
	import { tryggLenkje } from '#lib/tryggLenkje';

	let { settings, lenkjer }: { settings: SiteSettings; lenkjer: NavLenkje[] } = $props();

	const telefon = $derived(stegaClean(settings.phone || '').replace(/\s/g, ''));
	const epost = $derived(stegaClean(settings.email || ''));
	const telefonHref = $derived(telefon ? tryggLenkje(`tel:+47${telefon}`) : null);
	const epostHref = $derived(epost ? tryggLenkje(`mailto:${epost}`) : null);
	const facebook = $derived(tryggLenkje(settings.facebookUrl));

	function hrefAv(lenkje: NavLenkje): string | null {
		return tryggLenkje(lenkje.href);
	}
</script>

<footer class="botn f-mork">
	<div class="ramme botn__indre">
		<div class="botn__rutenett">
			<div class="botn__kolonne botn__kolonne--logo">
				<img
					class="botn__logo"
					src="/bilete/fjordly-logo-beige.svg"
					alt="Fjordly Ungdomssenter"
					width="267"
					height="72"
				/>
				<span>{settings.street}<br />{settings.postalCode} {settings.city}</span>
			</div>
			<div class="botn__kolonne">
				{#if settings.phone && telefonHref}<a href={telefonHref}>{settings.phone}</a>{/if}
				{#if settings.email && epostHref}<a href={epostHref}>{settings.email}</a>{/if}
				{#if facebook}<a href={facebook}>Facebook</a>{/if}
			</div>
			<div class="botn__kolonne">
				{#each lenkjer as lenkje}
					{#if hrefAv(lenkje)}
						<a href={hrefAv(lenkje)}>{lenkje.tekst}</a>
					{/if}
				{/each}
			</div>
		</div>
		<p class="botn__eigar">{settings.owner}</p>
	</div>
</footer>
