<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
</script>

<div class="mx-auto max-w-6xl px-6 py-8">
	<h1 class="mb-8 text-4xl font-bold text-gray-900">Admin Panel</h1>

	{#if form?.success}
		<div class="mb-6 rounded-lg bg-green-100 p-4 text-green-800">
			<p class="font-semibold">{form.message}</p>
		</div>
	{/if}

	{#if form?.message && !form?.success}
		<div class="mb-6 rounded-lg bg-red-100 p-4 text-red-800">
			<p class="font-semibold">{form.message}</p>
		</div>
	{/if}

	<!-- Create Trainer Form -->
	<section class="mb-12 rounded-lg bg-white p-6 shadow-lg">
		<h2 class="mb-6 text-2xl font-bold text-gray-900">Create Personal Trainer Account</h2>
		<form method="post" action="?/createTrainer" use:enhance class="space-y-4">
			<div class="grid gap-4 md:grid-cols-2">
				<label class="flex flex-col">
					<span class="mb-2 font-semibold text-gray-700">Full Name *</span>
					<input
						type="text"
						name="fullName"
						required
						class="rounded-md border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
					/>
				</label>

				<label class="flex flex-col">
					<span class="mb-2 font-semibold text-gray-700">Username *</span>
					<input
						type="text"
						name="username"
						required
						class="rounded-md border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
					/>
				</label>

				<label class="flex flex-col">
					<span class="mb-2 font-semibold text-gray-700">Email *</span>
					<input
						type="email"
						name="email"
						required
						class="rounded-md border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
					/>
				</label>

				<label class="flex flex-col">
					<span class="mb-2 font-semibold text-gray-700">Password *</span>
					<input
						type="password"
						name="password"
						required
						minlength="6"
						class="rounded-md border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
					/>
				</label>

				<label class="flex flex-col">
					<span class="mb-2 font-semibold text-gray-700">Specialization *</span>
					<input
						type="text"
						name="specialization"
						placeholder="e.g., Strength Training, Yoga, Cardio"
						required
						class="rounded-md border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
					/>
				</label>
			</div>

			<label class="flex flex-col">
				<span class="mb-2 font-semibold text-gray-700">Bio</span>
				<textarea
					name="bio"
					rows="3"
					placeholder="Brief description of the trainer's experience and expertise..."
					class="rounded-md border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
				></textarea>
			</label>

			<button
				type="submit"
				class="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
			>
				Create Trainer Account
			</button>
		</form>
	</section>

	<!-- Existing Trainers List -->
	<section class="rounded-lg bg-white p-6 shadow-lg">
		<h2 class="mb-6 text-2xl font-bold text-gray-900">Current Trainers</h2>

		{#if data.trainers.length === 0}
			<p class="text-gray-600">No trainers have been created yet.</p>
		{:else}
			<div class="space-y-4">
				{#each data.trainers as trainer}
					<div class="rounded-lg border border-gray-200 p-4">
						<div class="flex items-start justify-between">
							<div>
								<h3 class="text-xl font-bold text-gray-900">{trainer.fullName}</h3>
								<p class="text-sm text-gray-600">@{trainer.username} • {trainer.email}</p>
								<p class="mt-2 font-semibold text-blue-600">{trainer.specialization}</p>
								{#if trainer.bio}
									<p class="mt-2 text-gray-700">{trainer.bio}</p>
								{/if}
							</div>
							<span
								class="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-800"
							>
								Active
							</span>
						</div>
					</div>
				{/each}
			</div>
		{/if}
	</section>
</div>
