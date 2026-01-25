<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	function formatDate(dateString: string): string {
		const date = new Date(dateString);
		return date.toLocaleDateString('en-US', {
			weekday: 'long',
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
	}

	function formatTime(timeString: string): string {
		const [hours, minutes] = timeString.split(':');
		const hour = parseInt(hours);
		const ampm = hour >= 12 ? 'PM' : 'AM';
		const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
		return `${displayHour}:${minutes} ${ampm}`;
	}

	function isUpcoming(dateString: string, timeString: string): boolean {
		const bookingDateTime = new Date(`${dateString}T${timeString}`);
		return bookingDateTime > new Date();
	}
</script>

<div class="mx-auto max-w-6xl px-6 py-8">
	<div class="mb-8">
		<h1 class="text-4xl font-bold text-gray-900">My Dashboard</h1>
		<p class="mt-2 text-gray-600">Welcome back, {data.user.fullName}!</p>
	</div>

	<!-- Quick Stats -->
	<div class="mb-8 grid gap-6 md:grid-cols-3">
		<div class="rounded-lg bg-white p-6 shadow-md">
			<div class="text-3xl font-bold text-blue-600">
				{data.bookings.filter((b) => isUpcoming(b.bookingDate, b.startTime)).length}
			</div>
			<div class="mt-2 text-sm text-gray-600">Upcoming Sessions</div>
		</div>
		<div class="rounded-lg bg-white p-6 shadow-md">
			<div class="text-3xl font-bold text-green-600">{data.bookings.length}</div>
			<div class="mt-2 text-sm text-gray-600">Total Bookings</div>
		</div>
		<div class="rounded-lg bg-white p-6 shadow-md">
			<div class="text-3xl font-bold text-purple-600">{data.user.role}</div>
			<div class="mt-2 text-sm text-gray-600">Account Type</div>
		</div>
	</div>

	<!-- Quick Actions -->
	<div class="mb-8 flex gap-4">
		<a
			href="/bookings"
			class="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
		>
			Book New Session
		</a>
		{#if data.user.role === 'admin'}
			<a
				href="/admin"
				class="rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700"
			>
				Admin Panel
			</a>
		{/if}
	</div>

	<!-- My Bookings -->
	<section class="rounded-lg bg-white p-6 shadow-lg">
		<h2 class="mb-6 text-2xl font-bold text-gray-900">My Training Sessions</h2>

		{#if data.bookings.length === 0}
			<div class="py-12 text-center">
				<p class="mb-4 text-gray-600">You haven't booked any training sessions yet.</p>
				<a
					href="/bookings"
					class="inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
				>
					Book Your First Session
				</a>
			</div>
		{:else}
			<div class="space-y-4">
				{#each data.bookings as booking}
					{@const upcoming = isUpcoming(booking.bookingDate, booking.startTime)}
					<div
						class="rounded-lg border p-6 transition hover:shadow-md {upcoming
							? 'border-blue-300 bg-blue-50'
							: 'border-gray-200 bg-white'}"
					>
						<div class="flex items-start justify-between">
							<div class="flex-1">
								<div class="mb-2 flex items-center gap-3">
									<h3 class="text-xl font-bold text-gray-900">{booking.trainerName}</h3>
									<span
										class="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800"
									>
										{booking.trainerSpecialization}
									</span>
									{#if upcoming}
										<span
											class="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800"
										>
											Upcoming
										</span>
									{/if}
								</div>
								<div class="space-y-1 text-gray-700">
									<p class="font-semibold">{formatDate(booking.bookingDate)}</p>
									<p>
										{formatTime(booking.startTime)} - {formatTime(booking.endTime)}
									</p>
								</div>
							</div>
							<div class="text-right">
								<span
									class="inline-block rounded-full px-3 py-1 text-xs font-semibold {booking.status ===
									'confirmed'
										? 'bg-green-100 text-green-800'
										: booking.status === 'pending'
											? 'bg-yellow-100 text-yellow-800'
											: 'bg-red-100 text-red-800'}"
								>
									{booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
								</span>
							</div>
						</div>
					</div>
				{/each}
			</div>
		{/if}
	</section>
</div>
