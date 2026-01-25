<script lang="ts">
	import Navbar from '$lib/components/Navbar.svelte';
	import { type Snippet } from 'svelte';
	import '../layout.css';
	import type { LayoutData } from './$types';

	let { data, children }: { data: LayoutData; children: Snippet } = $props();
</script>

<div class="flex min-h-screen flex-col">
	<Navbar username={data.user.username} role={data.user.role} />
	<main class="flex-1 bg-gray-50">
		{@render children()}
	</main>
</div>
