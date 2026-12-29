<script lang="ts">
	import { stegaClean } from '@sanity/client/stega';
	import type { NavLenkje, SiteSettings } from '#lib/content/types';

	let { settings, lenkjer }: { settings: SiteSettings; lenkjer: NavLenkje[] } = $props();

	const telefon = $derived(stegaClean(settings.phone || '').replace(/\s/g, ''));
	const epost = $derived(stegaClean(settings.email || ''));
	const facebook = $derived(stegaClean(settings.facebookUrl || ''));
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
				{#if settings.phone}<a href="tel:+47{telefon}">{settings.phone}</a>{/if}
				{#if settings.email}<a href="mailto:{epost}">{settings.email}</a>{/if}
				{#if settings.facebookUrl}<a href={facebook}>Facebook</a>{/if}
			</div>
			<div class="botn__kolonne">
				{#each lenkjer as lenkje}
					<a href={stegaClean(lenkje.href)}>{lenkje.tekst}</a>
				{/each}
			</div>
		</div>
		<p class="botn__eigar">{settings.owner}</p>
	</div>
</footer>
