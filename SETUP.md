# ToKa - Personal Training Booking System

ToKa is a fitness company's web application for booking personal training sessions. Built with SvelteKit, it provides a comprehensive platform for users to book training sessions, trainers to manage their schedules, and admins to manage the system.

## Features

### For Users

- **User Registration & Authentication**: Secure account creation with email and password
- **Browse Trainers**: View all available personal trainers with their specializations and bios
- **Book Sessions**: Schedule 1-hour training sessions between 9 AM and 9 PM on weekdays
- **Dashboard**: View all upcoming and past training sessions
- **Profile Management**: Track booking history and account details

### For Admins

- **Create Trainer Accounts**: Add new personal trainers to the system
- **View All Trainers**: Manage the trainer roster with full details
- **User Management**: Oversee all platform activities

### System Features

- Time slot validation (9 AM - 9 PM, weekdays only)
- Double-booking prevention
- Session duration: 1 hour per booking
- Role-based access control (User, Trainer, Admin)

## Tech Stack

- **Framework**: SvelteKit 2.x (Svelte 5)
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: Lucia Auth (session-based)
- **Styling**: TailwindCSS 4.x
- **Language**: TypeScript
- **Containerization**: Docker Compose for database

## Database Schema

### Tables

1. **user**: User accounts with roles (user, trainer, admin)
2. **session**: Authentication sessions
3. **trainer**: Trainer profiles with specializations
4. **booking**: Training session bookings

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose (for database)

### Installation

1. **Clone the repository**

   ```bash
   cd /path/to/ToKa
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the database**

   ```bash
   npm run db:start
   ```

   This will start a PostgreSQL database using Docker Compose.

4. **Push the database schema**

   ```bash
   npm run db:push
   ```

   This will create all necessary tables in the database.

5. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

### Creating an Admin Account

Since the first user needs to be an admin to create trainers, you'll need to manually update a user's role in the database:

1. Register a normal user account through the web interface
2. Connect to your database:
   ```bash
   npm run db:studio
   ```
3. Find your user in the `user` table and change the `role` from `'user'` to `'admin'`
4. Refresh the application and you'll now have access to the Admin Panel

## Application Structure

```
src/
├── lib/
│   ├── components/
│   │   └── Navbar.svelte          # Navigation bar
│   └── server/
│       ├── auth.ts                # Authentication logic
│       └── db/
│           ├── index.ts           # Database connection
│           └── schema.ts          # Database schema
├── routes/
│   ├── +page.svelte               # Landing page
│   ├── +page.server.ts            # Logout action
│   ├── (auth)/
│   │   ├── login/                 # Login page
│   │   └── register/              # Registration page
│   └── (portal)/                  # Protected routes
│       ├── +layout.server.ts      # Authentication check
│       ├── +layout.svelte         # Portal layout with navbar
│       ├── profile/               # User dashboard
│       ├── bookings/              # Booking interface
│       └── admin/                 # Admin panel
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run db:start` - Start PostgreSQL database
- `npm run db:push` - Push schema changes to database
- `npm run db:generate` - Generate migration files
- `npm run db:studio` - Open Drizzle Studio (database GUI)
- `npm run lint` - Run linter
- `npm run format` - Format code with Prettier

## User Flow

1. **Landing Page**: Users arrive at the home page with company information
2. **Register/Login**: Create an account or log in to existing account
3. **Dashboard**: After login, users see their dashboard with booking statistics
4. **Book Session**: Navigate to bookings page, select a trainer, date, and time
5. **Confirmation**: Booking is confirmed and appears in the dashboard
6. **Admin Access**: Admins can access the admin panel to create trainer accounts

## Development Notes

### Database Management

- Use Drizzle Studio for visual database management: `npm run db:studio`
- Migrations are automatically generated when schema changes
- Always run `npm run db:push` after schema changes

### Authentication

- Sessions last 30 days
- Sessions are automatically renewed when 15 days remain
- Passwords are hashed using Argon2

### Booking Rules

- Sessions are 1 hour long
- Available time slots: 9:00 AM - 9:00 PM (last slot starts at 9 PM)
- Only weekdays (Monday-Friday)
- No double booking of trainer time slots

## Deployment

For production deployment:

1. Build the application:

   ```bash
   npm run build
   ```

2. Set up a production PostgreSQL database

3. Configure environment variables for database connection in `drizzle.config.ts`

4. Run migrations:

   ```bash
   npm run db:push
   ```

5. Start the production server:
   ```bash
   npm run preview
   ```

## License

This is a college project for ToKa fitness company.

## Support

For issues or questions, please refer to the project documentation or contact the development team.
