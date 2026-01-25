<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let selectedTrainer = $state<number | null>(null);
	let selectedDate = $state('');
	let selectedTime = $state('');

	// Generate time slots from 9 AM to 9 PM
	const timeSlots = Array.from({ length: 13 }, (_, i) => {
		const hour = i + 9;
		return `${hour.toString().padStart(2, '0')}:00`;
	});

	// Get minimum date (today)
	const today = new Date().toISOString().split('T')[0];

	function isWeekday(dateString: string): boolean {
		const date = new Date(dateString);
		const day = date.getDay();
		return day !== 0 && day !== 6;
	}

	$effect(() => {
		if (selectedDate && !isWeekday(selectedDate)) {
			selectedDate = '';
		}
	});
</script>

<div class="mx-auto max-w-6xl px-6 py-8">
	<h1 class="mb-8 text-4xl font-bold text-gray-900">Book a Training Session</h1>

	{#if form?.success}
		<div class="mb-6 rounded-lg bg-green-100 p-4 text-green-800">
			<p class="font-semibold">{form.message}</p>
			<a href="/profile" class="mt-2 inline-block text-green-700 underline">View your bookings</a>
		</div>
	{/if}

	{#if form?.message && !form?.success}
		<div class="mb-6 rounded-lg bg-red-100 p-4 text-red-800">
			<p class="font-semibold">{form.message}</p>
		</div>
	{/if}

	<!-- Trainer Selection -->
	<section class="mb-8">
		<h2 class="mb-4 text-2xl font-bold text-gray-900">Step 1: Choose Your Trainer</h2>
		<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each data.trainers as trainer}
				<button
					type="button"
					onclick={() => (selectedTrainer = trainer.id)}
					class="rounded-lg border-2 p-6 text-left transition {selectedTrainer === trainer.id
						? 'border-blue-600 bg-blue-50'
						: 'border-gray-300 bg-white hover:border-blue-400'}"
				>
					<h3 class="mb-2 text-xl font-bold text-gray-900">{trainer.fullName}</h3>
					<p class="mb-2 text-sm font-semibold text-blue-600">{trainer.specialization}</p>
					{#if trainer.bio}
						<p class="text-sm text-gray-600">{trainer.bio}</p>
					{/if}
				</button>
			{/each}

			{#if data.trainers.length === 0}
				<p class="col-span-full text-gray-600">
					No trainers available at the moment. Please check back later.
				</p>
			{/if}
		</div>
	</section>

	<!-- Date and Time Selection -->
	{#if selectedTrainer}
		<section class="mb-8">
			<h2 class="mb-4 text-2xl font-bold text-gray-900">Step 2: Select Date & Time</h2>
			<form method="post" action="?/book" use:enhance class="space-y-6">
				<input type="hidden" name="trainerId" value={selectedTrainer} />

				<div class="grid gap-6 md:grid-cols-2">
					<label class="flex flex-col">
						<span class="mb-2 font-semibold text-gray-700">Date (Weekdays Only)</span>
						<input
							type="date"
							name="bookingDate"
							bind:value={selectedDate}
							min={today}
							required
							class="rounded-md border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
						/>
						<span class="mt-1 text-sm text-gray-500">Select a weekday (Monday - Friday)</span>
					</label>

					<label class="flex flex-col">
						<span class="mb-2 font-semibold text-gray-700">Time (9 AM - 9 PM)</span>
						<select
							name="startTime"
							bind:value={selectedTime}
							required
							class="rounded-md border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
						>
							<option value="">Select a time</option>
							{#each timeSlots as slot}
								<option value={slot}>
									{slot} - {parseInt(slot.split(':')[0]) + 1}:00 (1 hour session)
								</option>
							{/each}
						</select>
						<span class="mt-1 text-sm text-gray-500">Each session is 1 hour</span>
					</label>
				</div>

				<button
					type="submit"
					disabled={!selectedDate || !selectedTime || !isWeekday(selectedDate)}
					class="rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
				>
					Confirm Booking
				</button>
			</form>
		</section>
	{/if}

	<!-- Information Box -->
	<section class="rounded-lg bg-blue-50 p-6">
		<h3 class="mb-3 text-lg font-bold text-gray-900">Booking Information</h3>
		<ul class="space-y-2 text-gray-700">
			<li>✓ Sessions are 1 hour long</li>
			<li>✓ Available Monday through Friday</li>
			<li>✓ Time slots from 9:00 AM to 9:00 PM</li>
			<li>✓ Book your preferred trainer in advance</li>
		</ul>
	</section>
</div>
