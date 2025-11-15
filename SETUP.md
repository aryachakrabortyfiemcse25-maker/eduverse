# Prisma + NeonDB + Better Auth Setup Guide

## 1. Get Your Neon Database Connection String

1. Go to [https://neon.tech](https://neon.tech)
2. Sign up or log in
3. Create a new project
4. Copy your connection string (it will look like: `postgresql://username:password@ep-xxx-xxx.region.aws.neon.tech/dbname?sslmode=require`)
5. Add it to your `.env` file as `DATABASE_URL`

## 2. Generate a Better Auth Secret

Run this command to generate a secure random secret:

```bash
openssl rand -base64 32
```

Or use Node.js:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Add it to `.env` as `BETTER_AUTH_SECRET`

## 3. Setup Google OAuth (Optional)

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing
3. Enable Google+ API
4. Go to Credentials → Create Credentials → OAuth 2.0 Client ID
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
6. Copy Client ID and Client Secret to `.env`

## 4. Setup GitHub OAuth (Optional)

1. Go to [GitHub Settings → Developer Settings](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Set Homepage URL: `http://localhost:3000`
4. Set Authorization callback URL: `http://localhost:3000/api/auth/callback/github`
5. Copy Client ID and Client Secret to `.env`

## 5. Generate Prisma Client

```bash
npx prisma generate
```

## 6. Push Database Schema to Neon

```bash
npx prisma db push
```

This will create all the tables in your Neon database.

## 7. (Optional) Open Prisma Studio to view your database

```bash
npx prisma studio
```

## 8. Start Development Server

```bash
npm run dev
```

## Database Models Included

- **User** - Main user authentication
- **Account** - OAuth provider accounts
- **Session** - User sessions
- **StudentProfile** - Student-specific data
- **TeacherProfile** - Teacher-specific data
- **AdminProfile** - Admin-specific data
- **Quiz** - Quiz challenges
- **Question** - Quiz questions
- **QuizAttempt** - Quiz submissions and leaderboard
- **Assignment** - Homework assignments
- **AssignmentSubmission** - Student submissions
- **AttendanceRecord** - Attendance tracking
- **FeePayment** - Fee management
- **Notice** - Announcements
- **Exam** - Exam scheduling

## Authentication Features

- ✅ Email/Password authentication
- ✅ Google OAuth
- ✅ GitHub OAuth
- ✅ Session management
- ✅ Email verification ready

## Next Steps

1. Update `.env` with your actual credentials
2. Run `npx prisma db push` to sync database
3. Run `npm run dev` to start the server
4. Authentication will be available at `/api/auth/*` endpoints
