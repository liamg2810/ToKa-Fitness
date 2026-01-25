<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/stores';

	let { username, role }: { username: string; role: string } = $props();

	let currentPath = $derived($page.url.pathname);

	function isActive(path: string): boolean {
		return currentPath === path;
	}
</script>

<nav class="bg-blue-600 text-white shadow-lg">
	<div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
		<div class="flex items-center gap-8">
			<a href="/" class="text-2xl font-bold hover:text-blue-100">ToKa</a>
			<div class="flex gap-6">
				<a
					href="/profile"
					class="transition hover:text-blue-100 {isActive('/profile')
						? 'border-b-2 border-white font-semibold'
						: ''}"
				>
					Dashboard
				</a>
				<a
					href="/bookings"
					class="transition hover:text-blue-100 {isActive('/bookings')
						? 'border-b-2 border-white font-semibold'
						: ''}"
				>
					Book Session
				</a>
				{#if role === 'admin'}
					<a
						href="/admin"
						class="transition hover:text-blue-100 {isActive('/admin')
							? 'border-b-2 border-white font-semibold'
							: ''}"
					>
						Admin
					</a>
				{/if}
			</div>
		</div>

		<div class="flex items-center gap-4">
			<span class="text-sm">Welcome, <span class="font-semibold">{username}</span></span>
			<form action="/?/logout" method="post" use:enhance>
				<button
					type="submit"
					class="rounded-md bg-blue-700 px-4 py-2 text-sm font-semibold transition hover:bg-blue-800"
				>
					Logout
				</button>
			</form>
		</div>
	</div>
</nav>
