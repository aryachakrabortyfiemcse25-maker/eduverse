#!/bin/bash

echo "🚀 Supabase Migration Setup"
echo "==========================="
echo ""

# Install dependencies
echo "📦 Installing Supabase packages..."
npm install

echo ""
echo "✅ Dependencies installed!"
echo ""

# Check if .env has been configured
if grep -q "\[YOUR-PASSWORD\]" .env 2>/dev/null || grep -q "\[YOUR-PROJECT-REF\]" .env 2>/dev/null; then
    echo "⚠️  WARNING: .env file needs configuration!"
    echo ""
    echo "Please update .env with your Supabase credentials:"
    echo "1. Go to https://supabase.com and create a project"
    echo "2. Get your credentials from Project Settings > API"
    echo "3. Update the .env file with your actual values"
    echo ""
    echo "See SUPABASE_MIGRATION.md for detailed instructions"
else
    echo "✅ .env appears to be configured"
    echo ""
    
    # Generate Prisma client
    echo "🔨 Generating Prisma client..."
    npx prisma generate
    
    echo ""
    echo "📤 Pushing schema to Supabase..."
    npx prisma db push
    
    echo ""
    echo "🎉 Setup complete! Run 'npm run dev' to start the server"
fi

echo ""
echo "📖 For more information, see SUPABASE_MIGRATION.md"
