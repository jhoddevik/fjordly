<script lang="ts">
	import type { NavLenkje, SiteSettings } from '#lib/content/types';

	let { settings, lenkjer }: { settings: SiteSettings; lenkjer: NavLenkje[] } = $props();

	const telefon = $derived(settings.phone.replace(/\s/g, ''));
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
				<a href="tel:+47{telefon}">{settings.phone}</a>
				<a href="mailto:{settings.email}">{settings.email}</a>
				<a href={settings.facebookUrl}>Facebook</a>
			</div>
			<div class="botn__kolonne">
				{#each lenkjer as lenkje}
					<a href={lenkje.href}>{lenkje.tekst}</a>
				{/each}
			</div>
		</div>
		<p class="botn__eigar">{settings.owner}</p>
	</div>
</footer>
