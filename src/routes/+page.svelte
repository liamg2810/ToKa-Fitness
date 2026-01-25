<script lang="ts">
	import { page } from '$app/stores';

	let user = $derived($page.data.user);
</script>

<div class="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
	<!-- Hero Section -->
	<section class="px-6 py-20 text-center">
		<div class="mx-auto max-w-4xl">
			<h1 class="mb-6 text-6xl font-bold text-gray-900">Welcome to ToKa</h1>
			<p class="mb-4 text-2xl text-gray-700">Your Premier Fitness Destination</p>
			<p class="mb-8 text-xl text-gray-600">
				Transform your body, elevate your mind, and achieve your fitness goals with our expert
				personal trainers
			</p>
			{#if !user}
				<div class="flex justify-center gap-4">
					<a
						href="/register"
						class="rounded-lg bg-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-blue-700"
					>
						Get Started
					</a>
					<a
						href="/login"
						class="rounded-lg border-2 border-blue-600 bg-white px-8 py-4 text-lg font-semibold text-blue-600 shadow-lg transition hover:bg-blue-50"
					>
						Login
					</a>
				</div>
			{:else}
				<a
					href="/profile"
					class="inline-block rounded-lg bg-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-blue-700"
				>
					Go to Dashboard
				</a>
			{/if}
		</div>
	</section>

	<!-- Features Section -->
	<section class="bg-white px-6 py-16">
		<div class="mx-auto max-w-6xl">
			<h2 class="mb-12 text-center text-4xl font-bold text-gray-900">Why Choose ToKa?</h2>
			<div class="grid gap-8 md:grid-cols-3">
				<div class="rounded-lg bg-blue-50 p-6 shadow-md">
					<div class="mb-4 text-4xl">💪</div>
					<h3 class="mb-3 text-xl font-bold text-gray-900">Expert Trainers</h3>
					<p class="text-gray-700">
						Work with certified personal trainers who are passionate about helping you reach your
						goals
					</p>
				</div>
				<div class="rounded-lg bg-blue-50 p-6 shadow-md">
					<div class="mb-4 text-4xl">📅</div>
					<h3 class="mb-3 text-xl font-bold text-gray-900">Flexible Scheduling</h3>
					<p class="text-gray-700">
						Book sessions between 9 AM and 10 PM on weekdays that fit your busy schedule
					</p>
				</div>
				<div class="rounded-lg bg-blue-50 p-6 shadow-md">
					<div class="mb-4 text-4xl">🏋️</div>
					<h3 class="mb-3 text-xl font-bold text-gray-900">State-of-the-Art Gym</h3>
					<p class="text-gray-700">
						Train in our fully equipped facility with top-of-the-line equipment and amenities
					</p>
				</div>
			</div>
		</div>
	</section>

	<!-- How It Works Section -->
	<section class="px-6 py-16">
		<div class="mx-auto max-w-6xl">
			<h2 class="mb-12 text-center text-4xl font-bold text-gray-900">How It Works</h2>
			<div class="grid gap-8 md:grid-cols-4">
				<div class="text-center">
					<div class="mb-4 text-5xl font-bold text-blue-600">1</div>
					<h3 class="mb-2 text-lg font-bold text-gray-900">Create Account</h3>
					<p class="text-gray-700">Sign up for free in just a few clicks</p>
				</div>
				<div class="text-center">
					<div class="mb-4 text-5xl font-bold text-blue-600">2</div>
					<h3 class="mb-2 text-lg font-bold text-gray-900">Choose Your Trainer</h3>
					<p class="text-gray-700">Browse our expert trainers and find your perfect match</p>
				</div>
				<div class="text-center">
					<div class="mb-4 text-5xl font-bold text-blue-600">3</div>
					<h3 class="mb-2 text-lg font-bold text-gray-900">Book a Session</h3>
					<p class="text-gray-700">Select a convenient time slot that works for you</p>
				</div>
				<div class="text-center">
					<div class="mb-4 text-5xl font-bold text-blue-600">4</div>
					<h3 class="mb-2 text-lg font-bold text-gray-900">Start Training</h3>
					<p class="text-gray-700">Show up and crush your fitness goals!</p>
				</div>
			</div>
		</div>
	</section>

	<!-- CTA Section -->
	<section class="bg-blue-600 px-6 py-16 text-center text-white">
		<div class="mx-auto max-w-3xl">
			<h2 class="mb-6 text-4xl font-bold">Ready to Transform Your Life?</h2>
			<p class="mb-8 text-xl">
				Join ToKa today and take the first step towards a healthier, stronger you
			</p>
			{#if !user}
				<a
					href="/register"
					class="inline-block rounded-lg bg-white px-8 py-4 text-lg font-semibold text-blue-600 shadow-lg transition hover:bg-gray-100"
				>
					Sign Up Now
				</a>
			{/if}
		</div>
	</section>
</div>
