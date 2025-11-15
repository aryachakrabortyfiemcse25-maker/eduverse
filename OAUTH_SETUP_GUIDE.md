# OAuth Setup Guide for Supabase (Google & GitHub)

## Quick Setup Steps

### 1. Get Your OAuth Credentials

#### For Google OAuth:
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable **Google+ API**
4. Go to **Credentials** → **Create Credentials** → **OAuth 2.0 Client ID**
5. Configure OAuth consent screen (add your email as test user)
6. For **Authorized JavaScript origins**, add:
   - `http://localhost:3001`
   - `http://localhost:3000`
   - `https://jwaduwwinppbreoafbwj.supabase.co`
7. For **Authorized redirect URIs**, add:
   - `https://jwaduwwinppbreoafbwj.supabase.co/auth/v1/callback`
8. Copy your **Client ID** and **Client Secret**

#### For GitHub OAuth:
1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click **New OAuth App**
3. Fill in:
   - **Application name**: Eduverse
   - **Homepage URL**: `http://localhost:3001`
   - **Authorization callback URL**: `https://jwaduwwinppbreoafbwj.supabase.co/auth/v1/callback`
4. Click **Register application**
5. Generate a new **Client Secret**
6. Copy your **Client ID** and **Client Secret**

### 2. Configure Supabase Dashboard

1. Go to [Supabase Dashboard](https://supabase.com/dashboard/project/jwaduwwinppbreoafbwj)
2. Navigate to **Authentication** → **Providers**
3. Enable **Google**:
   - Paste your Google Client ID
   - Paste your Google Client Secret
   - Click Save
4. Enable **GitHub**:
   - Paste your GitHub Client ID
   - Paste your GitHub Client Secret
   - Click Save

### 3. Configure Site URL

1. In Supabase Dashboard → **Authentication** → **URL Configuration**
2. Set **Site URL** to: `http://localhost:3001`
3. Add to **Redirect URLs**:
   - `http://localhost:3001/auth/callback`
   - `http://localhost:3000/auth/callback`

### 4. Test the Authentication

1. Start your Next.js dev server:
   ```powershell
   cd "C:\Users\Rajdip\Downloads\Edu ca thon\next-edu"
   npm run dev
   ```

2. Open: `http://localhost:3001/auth-test`

3. Click **Continue with Google** or **Continue with GitHub**

4. You should be redirected to the provider, authenticate, and come back to your app

## Troubleshooting

### Error: "Invalid redirect URI"
- Make sure the redirect URI in your OAuth app matches exactly: `https://jwaduwwinppbreoafbwj.supabase.co/auth/v1/callback`
- Check that the Site URL in Supabase matches your local dev server

### Error: "Provider not enabled"
- Go to Supabase Dashboard → Authentication → Providers
- Make sure Google/GitHub are toggled ON (green)
- Verify Client ID and Secret are saved

### Error: "redirect_uri_mismatch"
- Double-check the OAuth app redirect URIs
- Add both the Supabase callback URL and your local callback URL

### Still not working?
1. Clear browser cache and cookies
2. Try in incognito/private window
3. Check browser console for errors (F12)
4. Verify your Supabase project is not paused (free tier auto-pauses)

## Current Configuration

- **Supabase Project**: jwaduwwinppbreoafbwj
- **Region**: Singapore (ap-southeast-1)
- **Supabase URL**: https://jwaduwwinppbreoafbwj.supabase.co
- **Local Dev**: http://localhost:3001
- **Auth Callback**: /auth/callback

## Security Notes

⚠️ **Never commit OAuth secrets to Git!**
- OAuth credentials should ONLY be in Supabase Dashboard
- Never put them in .env or code
- GitHub secret scanning will block pushes with exposed secrets
