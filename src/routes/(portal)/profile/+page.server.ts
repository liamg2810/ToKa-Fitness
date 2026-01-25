import { db } from '$lib/server/db';
import * as table from '$lib/server/db/schema';
import type { RequestEvent } from '@sveltejs/kit';
import { redirect } from '@sveltejs/kit';
import { desc, eq } from 'drizzle-orm';

export const load = async (event: RequestEvent) => {
	if (!event.locals.user) {
		return redirect(302, '/login');
	}

	// Get user details
	const [userRecord] = await db
		.select()
		.from(table.user)
		.where(eq(table.user.id, event.locals.user.id));

	// Get user's bookings
	const bookings = await db
		.select({
			id: table.booking.id,
			bookingDate: table.booking.bookingDate,
			startTime: table.booking.startTime,
			endTime: table.booking.endTime,
			status: table.booking.status,
			createdAt: table.booking.createdAt,
			trainerName: table.user.fullName,
			trainerSpecialization: table.trainer.specialization
		})
		.from(table.booking)
		.innerJoin(table.trainer, eq(table.booking.trainerId, table.trainer.id))
		.innerJoin(table.user, eq(table.trainer.userId, table.user.id))
		.where(eq(table.booking.userId, event.locals.user.id))
		.orderBy(desc(table.booking.bookingDate));

	return {
		user: userRecord,
		bookings
	};
};
