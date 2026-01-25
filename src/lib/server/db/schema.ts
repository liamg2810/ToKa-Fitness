import { date, integer, pgTable, serial, text, time, timestamp } from 'drizzle-orm/pg-core';

export const user = pgTable('user', {
	id: text('id').primaryKey(),
	age: integer('age'),
	username: text('username').notNull().unique(),
	passwordHash: text('password_hash').notNull(),
	role: text('role', { enum: ['user', 'admin', 'trainer'] })
		.notNull()
		.default('user'),
	email: text('email').notNull().unique(),
	fullName: text('full_name').notNull()
});

export const session = pgTable('session', {
	id: text('id').primaryKey(),
	userId: text('user_id')
		.notNull()
		.references(() => user.id),
	expiresAt: timestamp('expires_at', { withTimezone: true, mode: 'date' }).notNull()
});

export const trainer = pgTable('trainer', {
	id: serial('id').primaryKey(),
	userId: text('user_id')
		.notNull()
		.references(() => user.id),
	specialization: text('specialization').notNull(),
	bio: text('bio'),
	createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow()
});

export const booking = pgTable('booking', {
	id: serial('id').primaryKey(),
	userId: text('user_id')
		.notNull()
		.references(() => user.id),
	trainerId: integer('trainer_id')
		.notNull()
		.references(() => trainer.id),
	bookingDate: date('booking_date').notNull(),
	startTime: time('start_time').notNull(),
	endTime: time('end_time').notNull(),
	status: text('status', { enum: ['pending', 'confirmed', 'cancelled'] })
		.notNull()
		.default('confirmed'),
	createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow()
});

export type Session = typeof session.$inferSelect;
export type User = typeof user.$inferSelect;
export type Trainer = typeof trainer.$inferSelect;
export type Booking = typeof booking.$inferSelect;
