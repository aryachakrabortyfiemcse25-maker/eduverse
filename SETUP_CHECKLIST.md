# ✅ Supabase Setup Checklist

## Before You Start
- [ ] Go to [supabase.com](https://supabase.com)
- [ ] Create a free account (if you don't have one)

---

## Step 1: Create Project (5 minutes)
- [ ] Click "New Project"
- [ ] Enter project name: `eduverse` (or your choice)
- [ ] Choose a strong database password (save it!)
- [ ] Select region: Choose closest to you or `ap-southeast-1` (Singapore)
- [ ] Click "Create new project"
- [ ] ⏳ Wait for project to be ready (~2 minutes)

---

## Step 2: Get Credentials (2 minutes)

### From Project Settings > API:
- [ ] Copy **Project URL** 
  - Example: `https://abcdefghij.supabase.co`
- [ ] Copy **anon public** key (starts with `eyJ...`)
- [ ] Copy **service_role** key (starts with `eyJ...`)

### From Project Settings > Database:
- [ ] Click "Connection string" > "URI"
- [ ] Copy the full connection string
- [ ] Replace `[YOUR-PASSWORD]` with your database password

---

## Step 3: Update .env File (3 minutes)

Open `.env` file and replace ALL placeholder values:

```env
# Replace these 4 values:
DATABASE_URL="postgresql://postgres:YOUR_DB_PASSWORD@db.YOUR_PROJECT_REF.supabase.co:5432/postgres"
NEXT_PUBLIC_SUPABASE_URL="https://YOUR_PROJECT_REF.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-actual-anon-key-here"
SUPABASE_SERVICE_ROLE_KEY="your-actual-service-role-key-here"
```

**Example of filled .env:**
```env
DATABASE_URL="postgresql://postgres:MySecurePass123@db.xyzabcdefgh.supabase.co:5432/postgres"
DIRECT_URL="postgresql://postgres:MySecurePass123@db.xyzabcdefgh.supabase.co:5432/postgres"
NEXT_PUBLIC_SUPABASE_URL="https://xyzabcdefgh.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh5emFiY2RlZmdoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MDAwMDAwMDAsImV4cCI6MjAxNTU3NjAwMH0.abc123xyz"
SUPABASE_SERVICE_ROLE_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh5emFiY2RlZmdoIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTcwMDAwMDAwMCwiZXhwIjoyMDE1NTc2MDAwfQ.def456uvw"
```

- [ ] All 4 values updated
- [ ] No `[YOUR-PASSWORD]` or `[YOUR-PROJECT-REF]` left
- [ ] Save the file

---

## Step 4: Install & Setup (5 minutes)

### Option A: Automatic Setup (Recommended)
```powershell
# Run this in PowerShell:
.\setup-supabase.bat
```

### Option B: Manual Setup
```powershell
# 1. Install dependencies
npm install

# 2. Generate Prisma client
npx prisma generate

# 3. Push schema to Supabase
npx prisma db push

# 4. Start dev server
npm run dev
```

- [ ] Dependencies installed
- [ ] Prisma client generated
- [ ] Database schema pushed
- [ ] No errors in terminal

---

## Step 5: Test Authentication (2 minutes)

- [ ] Open browser: `http://localhost:3000/auth-test`
- [ ] Click "Sign Up" tab
- [ ] Enter name, email, password
- [ ] Click "Sign Up" button
- [ ] See "✅ Sign up successful!" message
- [ ] Click "Sign In" tab
- [ ] Enter same email and password
- [ ] Click "Sign In" button
- [ ] Should redirect to `/students` page
- [ ] See your name and email displayed

---

## Step 6: Configure OAuth (Optional, 10 minutes)

### For Google OAuth:
- [ ] Supabase Dashboard > Authentication > Providers
- [ ] Enable "Google" provider
- [ ] Enter your Google Client ID (from Google Cloud Console)
- [ ] Enter your Google Client Secret (from Google Cloud Console)
- [ ] Save
- [ ] Go to [Google Cloud Console](https://console.cloud.google.com)
- [ ] OAuth consent screen > Add authorized redirect URI:
  - `https://[YOUR-PROJECT-REF].supabase.co/auth/v1/callback`
- [ ] Save
- [ ] Test: Click "Continue with Google" on `/auth-test`

### For GitHub OAuth:
- [ ] Supabase Dashboard > Authentication > Providers
- [ ] Enable "GitHub" provider
- [ ] Enter your GitHub Client ID (from GitHub Developer Settings)
- [ ] Enter your GitHub Client Secret (from GitHub Developer Settings)
- [ ] Save
- [ ] Go to [GitHub Developer Settings](https://github.com/settings/developers)
- [ ] Your OAuth App > Authorization callback URL:
  - `https://[YOUR-PROJECT-REF].supabase.co/auth/v1/callback`
- [ ] Update application
- [ ] Test: Click "Continue with GitHub" on `/auth-test`

---

## ✅ Final Verification

- [ ] `npm run dev` starts without errors
- [ ] Can sign up with email/password
- [ ] Can sign in with email/password
- [ ] Redirects to `/students` after login
- [ ] Can sign out
- [ ] (Optional) Google OAuth works
- [ ] (Optional) GitHub OAuth works

---

## 🎉 You're Done!

Your project is now using Supabase for:
- ✅ PostgreSQL Database (no auto-sleep!)
- ✅ Authentication (email/password + OAuth)
- ✅ Session management
- ✅ Automatic token refresh

---

## 🆘 Need Help?

**Common Issues:**

1. **"Invalid API key"**
   - Check `NEXT_PUBLIC_SUPABASE_ANON_KEY` is correct
   - Make sure it's the `anon` key, not `service_role`

2. **"Connection refused"**
   - Verify database password in `DATABASE_URL`
   - Check project is running in Supabase Dashboard

3. **"Email not confirmed"**
   - Disable email confirmation:
   - Supabase Dashboard > Authentication > Email Auth
   - Uncheck "Enable email confirmations"

4. **OAuth not working**
   - Ensure provider is enabled in Supabase Dashboard
   - Verify callback URL matches in OAuth provider settings
   - Use format: `https://[PROJECT].supabase.co/auth/v1/callback`

**Still stuck?**
- Read `SUPABASE_MIGRATION.md` for detailed guide
- Read `MIGRATION_SUMMARY.md` for technical details
- Check [Supabase Docs](https://supabase.com/docs)

---

**Happy coding! 🚀**
