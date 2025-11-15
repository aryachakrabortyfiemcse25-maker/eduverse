@echo off
echo 🚀 Supabase Migration Setup
echo ===========================
echo.

REM Install dependencies
echo 📦 Installing Supabase packages...
call npm install

echo.
echo ✅ Dependencies installed!
echo.

REM Check if .env has been configured
findstr /C:"[YOUR-PASSWORD]" .env >nul 2>&1
if %errorlevel% equ 0 (
    echo ⚠️  WARNING: .env file needs configuration!
    echo.
    echo Please update .env with your Supabase credentials:
    echo 1. Go to https://supabase.com and create a project
    echo 2. Get your credentials from Project Settings ^> API
    echo 3. Update the .env file with your actual values
    echo.
    echo See SUPABASE_MIGRATION.md for detailed instructions
    goto :end
)

findstr /C:"[YOUR-PROJECT-REF]" .env >nul 2>&1
if %errorlevel% equ 0 (
    echo ⚠️  WARNING: .env file needs configuration!
    echo.
    echo Please update .env with your Supabase credentials:
    echo 1. Go to https://supabase.com and create a project
    echo 2. Get your credentials from Project Settings ^> API
    echo 3. Update the .env file with your actual values
    echo.
    echo See SUPABASE_MIGRATION.md for detailed instructions
    goto :end
)

echo ✅ .env appears to be configured
echo.

REM Generate Prisma client
echo 🔨 Generating Prisma client...
call npx prisma generate

echo.
echo 📤 Pushing schema to Supabase...
call npx prisma db push

echo.
echo 🎉 Setup complete! Run 'npm run dev' to start the server

:end
echo.
echo 📖 For more information, see SUPABASE_MIGRATION.md
pause
