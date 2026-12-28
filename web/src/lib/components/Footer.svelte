<script lang="ts">
	import type { SiteSettings } from '#lib/content/types';
	import { telHref } from '#lib/utils/format';

	let {
		settings,
		stillingVisible
	}: {
		settings: SiteSettings;
		stillingVisible: boolean;
	} = $props();
</script>

<footer class="bg-burgunder text-hvit py-12 mt-auto">
	<div class="container mx-auto px-4 grid md:grid-cols-3 gap-8">
		<div>
			<h2 class="font-heading text-xl mb-3">{settings.name}</h2>
			<p>Org.nr. {settings.organizationNumber}</p>
			<p>{settings.street}</p>
			<p>{settings.postalCode} {settings.city}</p>
		</div>
		<div>
			<h2 class="font-heading text-xl mb-3">Kontakt</h2>
			<p>
				<a class="underline hover:text-rosa" href={telHref(settings.phone)}>{settings.phone}</a>
			</p>
			<p>
				<a class="underline hover:text-rosa" href="mailto:{settings.email}">{settings.email}</a>
			</p>
			<p class="mt-3">
				<a class="underline hover:text-rosa" href={settings.facebookUrl} target="_blank" rel="noopener noreferrer">Facebook</a>
			</p>
		</div>
		<div class="space-y-2">
			<p><a class="underline hover:text-rosa" href="/aktuelt">Aktuelt</a></p>
			<p><a class="underline hover:text-rosa" href="/bli-frivillig">Bli frivillig</a></p>
			<p><a class="underline hover:text-rosa" href="/gi-gave">Gi gåve</a></p>
			{#if stillingVisible}
				<p><a class="underline hover:text-rosa" href="/stilling">Ledig stilling</a></p>
			{/if}
			<p>
				<a class="underline hover:text-rosa" href={settings.holmelyUrl} target="_blank" rel="noopener noreferrer">Holmely</a>
			</p>
			<p>
				<a class="underline hover:text-rosa" href={settings.privacyUrl} target="_blank" rel="noopener noreferrer">Personvern</a>
			</p>
			<p><a class="underline hover:text-rosa" href="/vilkar-pamelding">Vilkår</a></p>
			<p class="pt-2 text-beige/90">
				SMS-varsel om leir:
				<a class="underline hover:text-rosa" href={settings.smsAlertUrl} target="_blank" rel="noopener noreferrer">pameldinger.no</a>
			</p>
		</div>
	</div>
</footer>
