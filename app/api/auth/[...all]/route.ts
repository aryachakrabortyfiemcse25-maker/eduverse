// Auth API routes have been migrated to Supabase
// This file is kept for backward compatibility but returns 404

import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({ error: 'Auth routes migrated to Supabase' }, { status: 404 })
}

export async function POST() {
  return NextResponse.json({ error: 'Auth routes migrated to Supabase' }, { status: 404 })
}
