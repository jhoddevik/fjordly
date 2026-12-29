<script lang="ts">
	import type { SiteSettings } from '#lib/content/types';

	let { settings }: { settings: SiteSettings } = $props();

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
				<a href={settings.volunteerHref}>Bli frivillig</a>
				<a href={settings.giftUrl}>Gje ei gåve</a>
				<a href={settings.privacyUrl}>Personvern</a>
			</div>
		</div>
		<p class="botn__eigar">{settings.owner}</p>
	</div>
</footer>
