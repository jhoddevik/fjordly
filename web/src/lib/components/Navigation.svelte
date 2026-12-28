<script lang="ts">
	import { page } from '$app/state';

	let {
		shortName,
		mainMenu,
		moreMenu,
		stillingVisible
	}: {
		shortName: string;
		mainMenu: Array<{ title: string; href: string }>;
		moreMenu: Array<{ title: string; href: string }>;
		stillingVisible: boolean;
	} = $props();

	let open = $state(false);
	let moreOpen = $state(false);

	const extra = $derived(
		stillingVisible ? [...moreMenu, { title: 'Ledig stilling', href: '/stilling' }] : moreMenu
	);

	function close() {
		open = false;
		moreOpen = false;
	}
</script>

<nav class="bg-beige text-burgunder shadow-md sticky top-0 z-50 border-b border-burgunder/10">
	<div class="container mx-auto px-4">
		<div class="flex items-center justify-between h-16 gap-4">
			<a href="/" class="font-heading text-2xl font-bold tracking-tight" onclick={close}>{shortName}</a>

			<div class="hidden lg:flex items-center gap-5">
				{#each mainMenu as item}
					<a
						href={item.href}
						class="font-sans hover:text-oransje {page.url.pathname === item.href
							? 'border-b-2 border-oransje'
							: ''}"
					>
						{item.title}
					</a>
				{/each}
				<div class="relative">
					<button
						type="button"
						class="font-sans hover:text-oransje"
						onclick={() => (moreOpen = !moreOpen)}
						aria-expanded={moreOpen}
					>
						Meir
					</button>
					{#if moreOpen}
						<div class="absolute right-0 mt-2 w-48 bg-hvit rounded-lg shadow-lg py-2">
							{#each extra as item}
								<a
									href={item.href}
									class="block px-4 py-2 hover:bg-beige"
									onclick={close}
								>
									{item.title}
								</a>
							{/each}
						</div>
					{/if}
				</div>
			</div>

			<button
				type="button"
				class="lg:hidden p-2"
				aria-label="Meny"
				onclick={() => (open = !open)}
			>
				Meny
			</button>
		</div>
	</div>

	{#if open}
		<div class="lg:hidden border-t border-burgunder/10 px-4 py-4 space-y-2">
			{#each [...mainMenu, ...extra] as item}
				<a href={item.href} class="block py-2" onclick={close}>{item.title}</a>
			{/each}
		</div>
	{/if}
</nav>
