# OAuth Quick Reference Card

## 🔗 Important URLs

### Supabase Dashboard
- **Project Dashboard**: https://supabase.com/dashboard/project/jwaduwwinppbreoafbwj
- **Auth Providers**: https://supabase.com/dashboard/project/jwaduwwinppbreoafbwj/auth/providers
- **URL Config**: https://supabase.com/dashboard/project/jwaduwwinppbreoafbwj/auth/url-configuration

### OAuth App Creation
- **Google Console**: https://console.cloud.google.com/
- **GitHub OAuth Apps**: https://github.com/settings/developers

### Test Pages (After Dev Server Starts)
- **Auth Test**: http://localhost:3001/auth-test
- **OAuth Diagnostic**: http://localhost:3001/auth/test-oauth
- **Students Dashboard**: http://localhost:3001/students

---

## 📝 Copy-Paste Values

### Redirect URI (Use in OAuth Apps)
```
https://jwaduwwinppbreoafbwj.supabase.co/auth/v1/callback
```

### Site URL (Use in Supabase)
```
http://localhost:3001
```

### Additional Redirect URLs (Use in Supabase)
```
http://localhost:3001/auth/callback
http://localhost:3000/auth/callback
```

---

## ✅ Setup Checklist

### Google OAuth App
- [ ] Created project in Google Cloud Console
- [ ] Enabled Google+ API
- [ ] Created OAuth 2.0 Client ID
- [ ] Added redirect URI: `https://jwaduwwinppbreoafbwj.supabase.co/auth/v1/callback`
- [ ] Copied Client ID
- [ ] Copied Client Secret
- [ ] Pasted both into Supabase Dashboard (Auth → Providers → Google)

### GitHub OAuth App
- [ ] Created OAuth App in GitHub Developer Settings
- [ ] Set Homepage URL: `http://localhost:3001`
- [ ] Set callback URL: `https://jwaduwwinppbreoafbwj.supabase.co/auth/v1/callback`
- [ ] Generated Client Secret
- [ ] Copied Client ID
- [ ] Copied Client Secret
- [ ] Pasted both into Supabase Dashboard (Auth → Providers → GitHub)

### Supabase Configuration
- [ ] Opened Authentication → Providers in Supabase Dashboard
- [ ] Enabled Google provider
- [ ] Enabled GitHub provider
- [ ] Set Site URL to `http://localhost:3001`
- [ ] Added redirect URLs to whitelist
- [ ] Saved all changes

---

## 🚀 Quick Start Commands

### Run Setup Script
```powershell
cd "C:\Users\Rajdip\Downloads\Edu ca thon\next-edu"
.\setup-oauth.ps1
```

### Start Dev Server
```powershell
npm run dev
```

### Test OAuth
1. Open: http://localhost:3001/auth/test-oauth
2. Click "Check Configuration" first
3. Then test Google or GitHub

---

## 🐛 Common Errors & Fixes

### "redirect_uri_mismatch"
**Problem**: OAuth redirect URI doesn't match  
**Fix**: Double-check the redirect URI in your OAuth app is EXACTLY:
```
https://jwaduwwinppbreoafbwj.supabase.co/auth/v1/callback
```

### "Provider not enabled"
**Problem**: OAuth provider not configured in Supabase  
**Fix**: Go to Supabase Dashboard → Auth → Providers and enable it

### "Invalid Client ID"
**Problem**: Wrong credentials in Supabase  
**Fix**: Re-copy Client ID and Secret from OAuth app, paste again in Supabase

### "CORS error" or "Network error"
**Problem**: Supabase project might be paused  
**Fix**: Go to Supabase Dashboard and check project status, restore if needed

### Still stuck?
1. Clear browser cache and cookies
2. Try in incognito/private window
3. Check browser console (F12) for errors
4. Run diagnostic: http://localhost:3001/auth/test-oauth

---

## 🔐 Security Reminders

⚠️ **NEVER commit OAuth secrets to Git!**
- Keep secrets ONLY in Supabase Dashboard
- Don't put them in .env or code files
- .env is already in .gitignore (safe for Supabase keys)

---

## 📚 Full Documentation
See **OAUTH_SETUP_GUIDE.md** for detailed step-by-step instructions with screenshots.
