# Supabase Migration Guide

## ✅ Migration Complete!

Your project has been successfully migrated from Neon DB + Better Auth to Supabase for both database and authentication.

## 🚀 Setup Instructions

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Choose a name, database password, and region
4. Wait for the project to be created (~2 minutes)

### 2. Get Your Supabase Credentials

From your Supabase Dashboard:

**Project Settings > API**
- Copy `Project URL` 
- Copy `anon public` key
- Copy `service_role` key (keep this secret!)

**Project Settings > Database**
- Under "Connection String" > "URI", copy the connection string
- Replace `[YOUR-PASSWORD]` with your database password

### 3. Update `.env` File

Replace the placeholder values in `.env` with your actual Supabase credentials:

\`\`\`env
# Direct connection for Prisma migrations
DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres"
DIRECT_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres"

# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL="https://[YOUR-PROJECT-REF].supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key-here"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key-here"
\`\`\`

### 4. Install Dependencies

\`\`\`bash
npm install
\`\`\`

This will install:
- `@supabase/ssr` - Supabase Server-Side Rendering helpers
- `@supabase/supabase-js` - Supabase JavaScript client
- Remove Better Auth and Neon packages

### 5. Run Prisma Migrations

\`\`\`bash
# Generate Prisma client
npx prisma generate

# Push schema to Supabase
npx prisma db push

# (Optional) Open Prisma Studio to view data
npx prisma studio
\`\`\`

### 6. Configure OAuth Providers (Optional)

To enable Google/GitHub authentication:

1. **Go to Supabase Dashboard > Authentication > Providers**

2. **For Google:**
   - Enable Google provider
   - Add your Google Client ID (from Google Cloud Console)
   - Add your Google Client Secret (from Google Cloud Console)
   - Authorized redirect URL: `https://[YOUR-PROJECT-REF].supabase.co/auth/v1/callback`
   - Update Google Console redirect URI to match

3. **For GitHub:**
   - Enable GitHub provider
   - Add your GitHub Client ID (from GitHub Developer Settings)
   - Add your GitHub Client Secret (from GitHub Developer Settings)
   - Authorized callback URL: `https://[YOUR-PROJECT-REF].supabase.co/auth/v1/callback`
   - Update GitHub OAuth app callback URL to match

### 7. Start Development Server

\`\`\`bash
npm run dev
\`\`\`

Visit `http://localhost:3000/auth-test` to test authentication!

## 🎯 What Changed?

### Removed:
- ❌ `better-auth` package
- ❌ `@neondatabase/serverless` package
- ❌ `lib/auth.ts` (Better Auth config)
- ❌ `lib/auth-client.ts` (Better Auth client)
- ❌ `app/api/auth/[...all]/route.ts` (Better Auth API routes)

### Added:
- ✅ `@supabase/ssr` - Modern SSR support
- ✅ `@supabase/supabase-js` - Supabase client
- ✅ `lib/supabase/client.ts` - Browser client
- ✅ `lib/supabase/server.ts` - Server client
- ✅ `lib/supabase/middleware.ts` - Session refresh middleware
- ✅ `middleware.ts` - Root middleware for auth
- ✅ `app/auth/callback/route.ts` - OAuth callback handler
- ✅ Updated `app/auth-test/page.tsx` - New Supabase auth implementation

## 🔥 Key Benefits

1. **No Auto-Sleep Issues** - Supabase free tier doesn't auto-sleep like Neon
2. **Integrated Auth + DB** - Single platform for both
3. **Built-in OAuth** - Configure providers in dashboard (no code needed)
4. **Real-time Ready** - Supabase supports real-time subscriptions
5. **Better Free Tier** - 500MB database, 2GB file storage, 50,000 monthly active users
6. **Row Level Security** - Built-in database security policies
7. **Auto-generated APIs** - REST and GraphQL endpoints for your tables

## 📚 Features Available

### Authentication:
- ✅ Email/Password sign up and sign in
- ✅ Google OAuth (configure in dashboard)
- ✅ GitHub OAuth (configure in dashboard)
- ✅ Session management
- ✅ Automatic token refresh
- ✅ Email verification (can be enabled)
- ✅ Password reset flows

### Database:
- ✅ PostgreSQL (same as before)
- ✅ Prisma ORM (same as before)
- ✅ No connection pooling issues
- ✅ Better performance
- ✅ Prisma Studio support

## 🛠️ Troubleshooting

### Issue: "Invalid API key"
- Check that `NEXT_PUBLIC_SUPABASE_ANON_KEY` is correct in `.env`
- Make sure you're using the `anon` key, not the `service_role` key for client-side

### Issue: Database connection failed
- Verify `DATABASE_URL` has correct password
- Check that your IP is not blocked (Supabase allows all by default)
- Ensure you're using the direct connection URL, not the pooler

### Issue: OAuth not working
- Configure providers in Supabase Dashboard first
- Update OAuth app redirect URIs to use Supabase callback URL
- Make sure providers are enabled in Supabase

## 📖 Documentation

- [Supabase Auth Docs](https://supabase.com/docs/guides/auth)
- [Supabase Next.js Guide](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
- [Prisma with Supabase](https://www.prisma.io/docs/guides/database/supabase)

## 🎉 You're All Set!

Run `npm run dev` and test the authentication at `/auth-test`
