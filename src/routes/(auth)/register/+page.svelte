<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
</script>

<form
	method="post"
	action="?/register"
	use:enhance
	class="absolute top-1/2 left-1/2 flex w-auto -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-lg border bg-white p-8 shadow-xl"
>
	<h2 class="mb-4 w-full text-center text-4xl font-bold text-gray-800">Join ToKa</h2>
	<p class="mb-4 text-center text-gray-600">
		Create your account to start booking training sessions
	</p>

	<label class="flex flex-col">
		<span class="mb-1 text-sm font-medium text-gray-700">Full Name</span>
		<input
			name="fullName"
			required
			class="rounded-md border border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
		/>
	</label>
	<label class="flex flex-col">
		<span class="mb-1 text-sm font-medium text-gray-700">Username</span>
		<input
			name="username"
			required
			class="rounded-md border border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
		/>
	</label>
	<label class="flex flex-col">
		<span class="mb-1 text-sm font-medium text-gray-700">Email</span>
		<input
			type="email"
			required
			name="email"
			class="rounded-md border border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
		/>
	</label>
	<label class="flex flex-col">
		<span class="mb-1 text-sm font-medium text-gray-700">Password</span>
		<input
			type="password"
			name="password"
			required
			class="rounded-md border border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
		/>
	</label>
	<label class="flex flex-col">
		<span class="mb-1 text-sm font-medium text-gray-700">Confirm Password</span>
		<input
			required
			type="password"
			name="confirm-password"
			class="rounded-md border border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
		/>
	</label>

	{#if form?.message}
		<p class="text-center text-sm text-red-600">{form.message}</p>
	{/if}

	<button
		type="submit"
		class="mt-2 rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700"
		>Register</button
	>

	<p class="w-full text-center text-sm text-gray-600">
		Already have an account? <a href="/login" class="text-blue-600 underline hover:text-blue-700"
			>Login</a
		>
	</p>
</form>
