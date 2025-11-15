# Quick OAuth Setup Script
# This script helps you set up OAuth authentication step by step

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   OAuth Setup Helper for Eduverse" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if .env exists
$envPath = ".env"
if (Test-Path $envPath) {
    Write-Host "✅ Found .env file" -ForegroundColor Green
} else {
    Write-Host "❌ .env file not found!" -ForegroundColor Red
    Write-Host "Creating .env from .env.example..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    Write-Host "✅ Created .env file" -ForegroundColor Green
}

Write-Host ""
Write-Host "Current Configuration:" -ForegroundColor Yellow
Write-Host "----------------------" -ForegroundColor Yellow

# Read Supabase config
$envContent = Get-Content $envPath -Raw
if ($envContent -match 'NEXT_PUBLIC_SUPABASE_URL=(.+)') {
    $supabaseUrl = $matches[1].Trim()
    Write-Host "Supabase URL: $supabaseUrl" -ForegroundColor White
} else {
    Write-Host "⚠️  Supabase URL not found in .env" -ForegroundColor Red
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   Step-by-Step Setup Instructions" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "STEP 1: Create Google OAuth App" -ForegroundColor Yellow
Write-Host "--------------------------------" -ForegroundColor Yellow
Write-Host "1. Go to: https://console.cloud.google.com/" -ForegroundColor White
Write-Host "2. Create a new project or select existing" -ForegroundColor White
Write-Host "3. Enable Google+ API" -ForegroundColor White
Write-Host "4. Go to Credentials → Create OAuth 2.0 Client ID" -ForegroundColor White
Write-Host "5. Add Authorized redirect URI:" -ForegroundColor White
Write-Host "   https://jwaduwwinppbreoafbwj.supabase.co/auth/v1/callback" -ForegroundColor Cyan
Write-Host "6. Copy Client ID and Client Secret" -ForegroundColor White
Write-Host ""

Write-Host "STEP 2: Create GitHub OAuth App" -ForegroundColor Yellow
Write-Host "--------------------------------" -ForegroundColor Yellow
Write-Host "1. Go to: https://github.com/settings/developers" -ForegroundColor White
Write-Host "2. Click 'New OAuth App'" -ForegroundColor White
Write-Host "3. Fill in:" -ForegroundColor White
Write-Host "   - Application name: Eduverse" -ForegroundColor White
Write-Host "   - Homepage URL: http://localhost:3001" -ForegroundColor White
Write-Host "   - Callback URL: https://jwaduwwinppbreoafbwj.supabase.co/auth/v1/callback" -ForegroundColor Cyan
Write-Host "4. Generate Client Secret" -ForegroundColor White
Write-Host "5. Copy Client ID and Client Secret" -ForegroundColor White
Write-Host ""

Write-Host "STEP 3: Configure Supabase Dashboard" -ForegroundColor Yellow
Write-Host "------------------------------------" -ForegroundColor Yellow
Write-Host "1. Go to: https://supabase.com/dashboard/project/jwaduwwinppbreoafbwj" -ForegroundColor White
Write-Host "2. Navigate to: Authentication → Providers" -ForegroundColor White
Write-Host "3. Enable Google:" -ForegroundColor White
Write-Host "   - Paste Google Client ID" -ForegroundColor White
Write-Host "   - Paste Google Client Secret" -ForegroundColor White
Write-Host "   - Click Save" -ForegroundColor White
Write-Host "4. Enable GitHub:" -ForegroundColor White
Write-Host "   - Paste GitHub Client ID" -ForegroundColor White
Write-Host "   - Paste GitHub Client Secret" -ForegroundColor White
Write-Host "   - Click Save" -ForegroundColor White
Write-Host ""

Write-Host "STEP 4: Configure Site URL" -ForegroundColor Yellow
Write-Host "-------------------------" -ForegroundColor Yellow
Write-Host "1. In Supabase Dashboard: Authentication → URL Configuration" -ForegroundColor White
Write-Host "2. Set Site URL to: http://localhost:3001" -ForegroundColor Cyan
Write-Host "3. Add Redirect URLs:" -ForegroundColor White
Write-Host "   - http://localhost:3001/auth/callback" -ForegroundColor Cyan
Write-Host "   - http://localhost:3000/auth/callback" -ForegroundColor Cyan
Write-Host ""

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   Ready to Test?" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$response = Read-Host "Have you completed all steps above? (y/n)"

if ($response -eq 'y' -or $response -eq 'Y') {
    Write-Host ""
    Write-Host "Great! Starting development server..." -ForegroundColor Green
    Write-Host ""
    Write-Host "Once the server starts, visit:" -ForegroundColor Yellow
    Write-Host "  → http://localhost:3001/auth/test-oauth" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "This diagnostic page will help you test OAuth!" -ForegroundColor Green
    Write-Host ""
    
    # Start the dev server
    npm run dev
} else {
    Write-Host ""
    Write-Host "No problem! Complete the steps above and run this script again." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "For detailed instructions, see:" -ForegroundColor White
    Write-Host "  📖 OAUTH_SETUP_GUIDE.md" -ForegroundColor Cyan
    Write-Host ""
}
