<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<div class="pointer-events-none absolute -z-10 h-screen w-screen overflow-hidden bg-slate-50">
	<div
		class="absolute top-0 left-0 aspect-square h-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500 opacity-25 blur-2xl"
	></div>
	<div
		class="absolute right-0 bottom-0 aspect-square h-full translate-x-1/2 translate-y-1/2 rounded-full bg-blue-500 opacity-25 blur-2xl"
	></div>
</div>

{@render children()}
