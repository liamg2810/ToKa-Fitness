<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
</script>

<form
	method="post"
	action="?/login"
	use:enhance
	class="absolute top-1/2 left-1/2 flex w-auto -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-lg border bg-white p-4"
>
	<h2 class="mb-8 w-full text-center text-6xl font-bold">Welcome to ToKa</h2>

	<label class="flex flex-col">
		Username
		<input
			name="username"
			required
			class="mt-1 rounded-md border border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
		/>
	</label>
	<label class="flex flex-col">
		Email
		<input
			type="email"
			required
			name="email"
			class="mt-1 rounded-md border border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
		/>
	</label>
	<label class="flex flex-col">
		Password
		<input
			type="password"
			name="password"
			required
			class="mt-1 rounded-md border border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
		/>
	</label>
	<label class="flex flex-col">
		Confirm Password
		<input
			required
			type="password"
			name="confirm-password"
			class="mt-1 rounded-md border border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
		/>
	</label>
	<button
		formaction="?/register"
		class="rounded-md bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
		>Register</button
	>
	<p style="color: red">{form?.message ?? ''}</p>

	<p class="w-full text-center">
		Dont have an account? <a href="/login" class=" text-blue-600 underline">Login</a>
	</p>
</form>
<p style="color: red">{form?.message ?? ''}</p>
