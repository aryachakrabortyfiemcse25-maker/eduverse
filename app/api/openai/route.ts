import { NextRequest, NextResponse } from 'next/server'
import axios from 'axios'

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.OPENAI_API_KEY

    if (!apiKey) {
      return NextResponse.json(
        { error: { message: 'Server missing OPENAI_API_KEY environment variable' } },
        { status: 500 }
      )
    }

    const body = await request.json()

    // Forward request to OpenAI
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      body,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        timeout: 30000
      }
    )

    return NextResponse.json(response.data)
  } catch (error: any) {
    console.error('OpenAI API error:', error.message)
    
    if (error.response) {
      return NextResponse.json(
        error.response.data,
        { status: error.response.status }
      )
    }

    return NextResponse.json(
      { error: { message: error.message || 'Unknown proxy error' } },
      { status: 500 }
    )
  }
}
