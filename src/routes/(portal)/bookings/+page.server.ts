import { db } from '$lib/server/db';
import * as table from '$lib/server/db/schema';
import { fail, redirect } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	if (!event.locals.user) {
		return redirect(302, '/login');
	}

	// Get all trainers
	const trainers = await db
		.select({
			id: table.trainer.id,
			userId: table.trainer.userId,
			specialization: table.trainer.specialization,
			bio: table.trainer.bio,
			fullName: table.user.fullName
		})
		.from(table.trainer)
		.innerJoin(table.user, eq(table.trainer.userId, table.user.id));

	return {
		trainers
	};
};

export const actions: Actions = {
	book: async (event) => {
		if (!event.locals.user) {
			return fail(401, { message: 'Unauthorized' });
		}

		const formData = await event.request.formData();
		const trainerId = formData.get('trainerId');
		const bookingDate = formData.get('bookingDate');
		const startTime = formData.get('startTime');

		if (!trainerId || !bookingDate || !startTime) {
			return fail(400, { message: 'Missing required fields' });
		}

		// Calculate end time (1 hour later)
		const [hours, minutes] = startTime.toString().split(':');
		const endHour = (parseInt(hours) + 1).toString().padStart(2, '0');
		const endTime = `${endHour}:${minutes}`;

		// Validate time slot (9 AM - 10 PM, last slot starts at 9 PM)
		const startHour = parseInt(hours);
		if (startHour < 9 || startHour >= 21) {
			return fail(400, { message: 'Time slots are only available between 9 AM and 9 PM' });
		}

		// Validate date (only weekdays)
		const date = new Date(bookingDate.toString());
		const dayOfWeek = date.getDay();
		if (dayOfWeek === 0 || dayOfWeek === 6) {
			return fail(400, { message: 'Bookings are only available on weekdays' });
		}

		// Check if the slot is already booked
		const existingBooking = await db
			.select()
			.from(table.booking)
			.where(eq(table.booking.trainerId, parseInt(trainerId.toString())))
			.where(eq(table.booking.bookingDate, bookingDate.toString()))
			.where(eq(table.booking.startTime, startTime.toString()));

		if (existingBooking.length > 0) {
			return fail(400, { message: 'This time slot is already booked' });
		}

		try {
			await db.insert(table.booking).values({
				userId: event.locals.user.id,
				trainerId: parseInt(trainerId.toString()),
				bookingDate: bookingDate.toString(),
				startTime: startTime.toString(),
				endTime: endTime,
				status: 'confirmed'
			});

			return { success: true, message: 'Booking confirmed!' };
		} catch {
			return fail(500, { message: 'Failed to create booking' });
		}
	}
};
