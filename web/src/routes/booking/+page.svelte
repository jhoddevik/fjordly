<script lang="ts">
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();

	let sent = $state(false);
	let stored = $state(false);
	let errorMessage = $state('');
	let pending = $state(false);

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		pending = true;
		errorMessage = '';
		const form = event.currentTarget as HTMLFormElement;
		const payload = Object.fromEntries(new FormData(form).entries());
		try {
			const response = await fetch('/api/booking', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify(payload)
			});
			const result = await response.json();
			if (!response.ok) {
				errorMessage = result.message || 'Førespurnaden kunne ikkje sendast.';
				return;
			}
			stored = Boolean(result.stored);
			sent = true;
			form.reset();
		} catch {
			errorMessage = 'Førespurnaden kunne ikkje sendast. Prøv igjen, eller ring 57 85 32 25.';
		} finally {
			pending = false;
		}
	}
</script>

<svelte:head>
	<title>Booking — Fjordly</title>
</svelte:head>

<section class="container mx-auto px-4 py-10 max-w-3xl">
	<h1 class="font-heading text-4xl mb-4">{data.page.title}</h1>
	<div class="prose-fjordly mb-8">
		{#each data.page.paragraphs as paragraph}
			<p>{paragraph}</p>
		{/each}
	</div>

	{#if sent}
		<div class="bg-hvit rounded-xl p-6">
			<p class="font-heading text-2xl mb-2">
				{stored ? 'Takk. Førespurnaden er sendt.' : 'Takk. Førespurnaden er registrert i denne utgåva.'}
			</p>
			{#if !stored}
				<p class="mb-2">
					Han blir lagra i Sanity når prosjektet og skrivetoken er sett opp. Fjordly har ikkje fått han enno.
				</p>
			{:else}
				<p class="mb-2">Fjordly tek kontakt.</p>
			{/if}
			<p>Dette tyder ikkje at plassen er ledig eller reservert.</p>
		</div>
	{:else}
		<form class="bg-hvit rounded-xl p-6 space-y-4" onsubmit={submit}>
			<label class="block">Namn på arrangement
				<input name="arrangementName" required class="mt-1 w-full rounded-lg border px-3 py-2" />
			</label>
			<div class="grid sm:grid-cols-2 gap-4">
				<label class="block">Ønska dato frå
					<input type="date" name="dateFrom" required class="mt-1 w-full rounded-lg border px-3 py-2" />
				</label>
				<label class="block">Ønska dato til
					<input type="date" name="dateTo" required class="mt-1 w-full rounded-lg border px-3 py-2" />
				</label>
			</div>
			<label class="block">Kontaktperson
				<input name="contactName" required class="mt-1 w-full rounded-lg border px-3 py-2" />
			</label>
			<label class="block">Telefon
				<input name="phone" required class="mt-1 w-full rounded-lg border px-3 py-2" />
			</label>
			<label class="block">E-post
				<input type="email" name="email" required class="mt-1 w-full rounded-lg border px-3 py-2" />
			</label>
			<div class="grid sm:grid-cols-2 gap-4">
				<label class="block">Tal vaksne
					<input type="number" min="0" name="adults" class="mt-1 w-full rounded-lg border px-3 py-2" />
				</label>
				<label class="block">Tal barn
					<input type="number" min="0" name="children" class="mt-1 w-full rounded-lg border px-3 py-2" />
				</label>
			</div>
			<label class="block">Mat
				<textarea name="food" rows="3" class="mt-1 w-full rounded-lg border px-3 py-2"></textarea>
			</label>
			<label class="block">Overnatting
				<select name="overnight" class="mt-1 w-full rounded-lg border px-3 py-2">
					<option value="ja">Ja</option>
					<option value="nei">Nei</option>
				</select>
			</label>
			<label class="block">Romønske
				<input name="roomWish" class="mt-1 w-full rounded-lg border px-3 py-2" />
			</label>
			<label class="block">Allergi
				<textarea name="allergies" rows="2" class="mt-1 w-full rounded-lg border px-3 py-2"></textarea>
			</label>
			<label class="block">Anna
				<textarea name="notes" rows="3" class="mt-1 w-full rounded-lg border px-3 py-2"></textarea>
			</label>
			{#if errorMessage}
				<p class="text-rodbrun">{errorMessage}</p>
			{/if}
			<button class="bg-oransje text-hvit px-5 py-3 rounded-lg font-semibold" disabled={pending} type="submit">
				{pending ? 'Sender…' : 'Send førespurnad'}
			</button>
		</form>
	{/if}
</section>
