'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function TestOAuthPage() {
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  const testGoogleOAuth = async () => {
    setLoading(true)
    setStatus('🔄 Testing Google OAuth...')
    
    try {
      // Get current origin
      const origin = window.location.origin
      setStatus(`✅ Origin: ${origin}`)
      
      // Build redirect URL
      const redirectUrl = `${origin}/auth/callback`
      setStatus(prev => `${prev}\n✅ Redirect URL: ${redirectUrl}`)
      
      // Try OAuth
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl,
        },
      })
      
      if (error) {
        setStatus(prev => `${prev}\n❌ Error: ${error.message}`)
        console.error('OAuth Error:', error)
      } else {
        setStatus(prev => `${prev}\n✅ OAuth initiated successfully!`)
        setStatus(prev => `${prev}\n🔄 Redirecting to Google...`)
      }
    } catch (err: any) {
      setStatus(prev => `${prev}\n❌ Exception: ${err.message}`)
      console.error('Exception:', err)
    } finally {
      setLoading(false)
    }
  }

  const testGitHubOAuth = async () => {
    setLoading(true)
    setStatus('🔄 Testing GitHub OAuth...')
    
    try {
      // Get current origin
      const origin = window.location.origin
      setStatus(`✅ Origin: ${origin}`)
      
      // Build redirect URL
      const redirectUrl = `${origin}/auth/callback`
      setStatus(prev => `${prev}\n✅ Redirect URL: ${redirectUrl}`)
      
      // Try OAuth
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'github',
        options: {
          redirectTo: redirectUrl,
        },
      })
      
      if (error) {
        setStatus(prev => `${prev}\n❌ Error: ${error.message}`)
        console.error('OAuth Error:', error)
      } else {
        setStatus(prev => `${prev}\n✅ OAuth initiated successfully!`)
        setStatus(prev => `${prev}\n🔄 Redirecting to GitHub...`)
      }
    } catch (err: any) {
      setStatus(prev => `${prev}\n❌ Exception: ${err.message}`)
      console.error('Exception:', err)
    } finally {
      setLoading(false)
    }
  }

  const checkConfig = async () => {
    setLoading(true)
    setStatus('🔍 Checking Supabase Configuration...\n')
    
    try {
      const origin = window.location.origin
      setStatus(prev => `${prev}\n✅ Current Origin: ${origin}`)
      
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      setStatus(prev => `${prev}\n✅ Supabase URL: ${supabaseUrl}`)
      
      const hasAnonKey = !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      setStatus(prev => `${prev}\n${hasAnonKey ? '✅' : '❌'} Anon Key: ${hasAnonKey ? 'Present' : 'Missing'}`)
      
      // Test connection
      const { data, error } = await supabase.auth.getSession()
      if (error) {
        setStatus(prev => `${prev}\n❌ Connection Error: ${error.message}`)
      } else {
        setStatus(prev => `${prev}\n✅ Supabase Connection: OK`)
        setStatus(prev => `${prev}\n${data.session ? '✅ Active Session' : '⚪ No Active Session'}`)
      }
      
      setStatus(prev => `${prev}\n\n📋 Next Steps:`)
      setStatus(prev => `${prev}\n1. Go to Supabase Dashboard → Authentication → Providers`)
      setStatus(prev => `${prev}\n2. Enable Google and GitHub providers`)
      setStatus(prev => `${prev}\n3. Add OAuth credentials (see OAUTH_SETUP_GUIDE.md)`)
      setStatus(prev => `${prev}\n4. Set redirect URL: ${supabaseUrl}/auth/v1/callback`)
      
    } catch (err: any) {
      setStatus(prev => `${prev}\n❌ Error: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '2rem',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '16px',
        padding: '2rem',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <h1 style={{ margin: 0, marginBottom: '1rem', color: '#333' }}>
          🔐 OAuth Diagnostic Tool
        </h1>
        
        <p style={{ color: '#666', marginBottom: '2rem' }}>
          Use this tool to test and diagnose OAuth authentication issues with Google and GitHub.
        </p>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <button
            onClick={checkConfig}
            disabled={loading}
            style={{
              flex: 1,
              minWidth: '200px',
              padding: '12px 24px',
              fontSize: '16px',
              fontWeight: 'bold',
              border: 'none',
              borderRadius: '8px',
              background: '#667eea',
              color: 'white',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.6 : 1,
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => !loading && (e.currentTarget.style.background = '#5568d3')}
            onMouseOut={(e) => !loading && (e.currentTarget.style.background = '#667eea')}
          >
            🔍 Check Configuration
          </button>
          
          <button
            onClick={testGoogleOAuth}
            disabled={loading}
            style={{
              flex: 1,
              minWidth: '200px',
              padding: '12px 24px',
              fontSize: '16px',
              fontWeight: 'bold',
              border: 'none',
              borderRadius: '8px',
              background: '#4285F4',
              color: 'white',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.6 : 1,
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => !loading && (e.currentTarget.style.background = '#3367D6')}
            onMouseOut={(e) => !loading && (e.currentTarget.style.background = '#4285F4')}
          >
            🔴 Test Google OAuth
          </button>
          
          <button
            onClick={testGitHubOAuth}
            disabled={loading}
            style={{
              flex: 1,
              minWidth: '200px',
              padding: '12px 24px',
              fontSize: '16px',
              fontWeight: 'bold',
              border: 'none',
              borderRadius: '8px',
              background: '#24292e',
              color: 'white',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.6 : 1,
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => !loading && (e.currentTarget.style.background = '#1b1f23')}
            onMouseOut={(e) => !loading && (e.currentTarget.style.background = '#24292e')}
          >
            ⚫ Test GitHub OAuth
          </button>
        </div>

        {status && (
          <div style={{
            background: '#f7fafc',
            border: '2px solid #e2e8f0',
            borderRadius: '8px',
            padding: '1.5rem',
            fontFamily: 'monospace',
            fontSize: '14px',
            whiteSpace: 'pre-wrap',
            color: '#2d3748',
            maxHeight: '400px',
            overflowY: 'auto'
          }}>
            {status}
          </div>
        )}

        <div style={{
          marginTop: '2rem',
          padding: '1rem',
          background: '#fff3cd',
          border: '1px solid #ffc107',
          borderRadius: '8px',
          fontSize: '14px'
        }}>
          <strong>⚠️ Important:</strong> Before testing, make sure you've:
          <ol style={{ margin: '0.5rem 0 0 1.5rem' }}>
            <li>Created OAuth apps on Google Cloud Console and GitHub</li>
            <li>Added the correct redirect URIs to your OAuth apps</li>
            <li>Enabled and configured providers in Supabase Dashboard</li>
            <li>Set the correct Site URL in Supabase Auth settings</li>
          </ol>
          <p style={{ margin: '0.5rem 0 0 0' }}>
            📖 See <strong>OAUTH_SETUP_GUIDE.md</strong> for detailed instructions
          </p>
        </div>
      </div>
    </div>
  )
}
