import { db } from '$lib/server/db';
import * as table from '$lib/server/db/schema';
import { hash } from '@node-rs/argon2';
import { encodeBase32LowerCase } from '@oslojs/encoding';
import { fail, redirect } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	if (!event.locals.user) {
		return redirect(302, '/login');
	}

	// Check if user is admin
	const [userRecord] = await db
		.select()
		.from(table.user)
		.where(eq(table.user.id, event.locals.user.id));

	if (!userRecord || userRecord.role !== 'admin') {
		return redirect(302, '/profile');
	}

	// Get all trainers
	const trainers = await db
		.select({
			id: table.trainer.id,
			userId: table.trainer.userId,
			specialization: table.trainer.specialization,
			bio: table.trainer.bio,
			fullName: table.user.fullName,
			email: table.user.email,
			username: table.user.username
		})
		.from(table.trainer)
		.innerJoin(table.user, eq(table.trainer.userId, table.user.id));

	return {
		trainers
	};
};

export const actions: Actions = {
	createTrainer: async (event) => {
		if (!event.locals.user) {
			return fail(401, { message: 'Unauthorized' });
		}

		// Verify admin status
		const [userRecord] = await db
			.select()
			.from(table.user)
			.where(eq(table.user.id, event.locals.user.id));

		if (!userRecord || userRecord.role !== 'admin') {
			return fail(403, { message: 'Forbidden: Admin access required' });
		}

		const formData = await event.request.formData();
		const username = formData.get('username');
		const password = formData.get('password');
		const email = formData.get('email');
		const fullName = formData.get('fullName');
		const specialization = formData.get('specialization');
		const bio = formData.get('bio');

		if (!username || !password || !email || !fullName || !specialization) {
			return fail(400, { message: 'Missing required fields' });
		}

		const userId = generateUserId();
		const passwordHash = await hash(password.toString(), {
			memoryCost: 19456,
			timeCost: 2,
			outputLen: 32,
			parallelism: 1
		});

		try {
			// Create user account with trainer role
			await db.insert(table.user).values({
				id: userId,
				username: username.toString(),
				passwordHash,
				email: email.toString(),
				fullName: fullName.toString(),
				role: 'trainer'
			});

			// Create trainer profile
			await db.insert(table.trainer).values({
				userId,
				specialization: specialization.toString(),
				bio: bio?.toString() || null
			});

			return { success: true, message: 'Trainer account created successfully!' };
		} catch {
			return fail(500, {
				message: 'Failed to create trainer account. Username or email may already exist.'
			});
		}
	}
};

function generateUserId() {
	const bytes = crypto.getRandomValues(new Uint8Array(15));
	const id = encodeBase32LowerCase(bytes);
	return id;
}
