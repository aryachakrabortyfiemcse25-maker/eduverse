'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import styles from './auth-test.module.css'

export default function AuthTestPage() {
  const router = useRouter()
  const supabase = createClient()
  
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
      if (session?.user) {
        setTimeout(() => {
          router.push('/students')
        }, 1500)
      }
    })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (session?.user) {
        setTimeout(() => {
          router.push('/students')
        }, 1500)
      }
    })

    return () => subscription.unsubscribe()
  }, [router, supabase])

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage('')
    
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name,
          },
        },
      })

      if (error) {
        if (error.message.includes('already registered')) {
          setMessage('❌ Email already exists. Please sign in instead.')
        } else {
          setMessage('❌ Sign up failed: ' + error.message)
        }
      } else if (data.user) {
        setMessage('✅ Sign up successful! You can now sign in.')
        setIsSignUp(false)
        setEmail('')
        setPassword('')
        setName('')
      }
    } catch (error: any) {
      setMessage('❌ Sign up failed: ' + (error.message || String(error)))
      console.error('Sign up error:', error)
    }
  }

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage('')
    
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        if (error.message.includes('Invalid login credentials')) {
          setMessage('❌ Invalid email or password. Please try again.')
        } else if (error.message.includes('Email not confirmed')) {
          setMessage('❌ Please confirm your email first.')
        } else {
          setMessage('❌ Sign in failed: ' + error.message)
        }
      } else if (data.user) {
        setMessage('✅ Sign in successful! Redirecting...')
        setTimeout(() => {
          router.push('/students')
        }, 1500)
      }
    } catch (error: any) {
      setMessage('❌ Sign in failed: ' + (error.message || String(error)))
      console.error('Sign in error:', error)
    }
  }

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut()
      setMessage('✅ Signed out successfully')
      setUser(null)
    } catch (error: any) {
      setMessage('❌ Sign out failed: ' + error.message)
    }
  }

  const handleGoogleSignIn = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      })
      if (error) {
        setMessage('❌ Google sign in failed: ' + error.message)
      }
    } catch (error: any) {
      setMessage('❌ Google sign in failed: ' + error.message)
      console.error('Google sign in error:', error)
    }
  }

  const handleGithubSignIn = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'github',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      })
      if (error) {
        setMessage('❌ GitHub sign in failed: ' + error.message)
      }
    } catch (error: any) {
      setMessage('❌ GitHub sign in failed: ' + error.message)
      console.error('GitHub sign in error:', error)
    }
  }

  if (loading) {
    return (
      <div className={styles.container}>
        <div className="glass-card" style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ 
            display: 'inline-block', 
            width: '40px', 
            height: '40px', 
            border: '4px solid rgba(190, 39, 245, 0.3)',
            borderTop: '4px solid var(--primary)',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          <p style={{ marginTop: '1rem', color: 'var(--muted)' }}>Loading session...</p>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <div className="glass-card" style={{ maxWidth: '500px', margin: '0 auto' }}>
        <h1>🔐 Authentication Test</h1>
        
        {user ? (
          <div className={styles.sessionInfo}>
            <h2>✅ Authenticated!</h2>
            <div className={styles.userInfo}>
              <p><strong>Name:</strong> {user.user_metadata?.name || 'N/A'}</p>
              <p><strong>Email:</strong> {user.email || 'N/A'}</p>
              <p><strong>User ID:</strong> {user.id || 'N/A'}</p>
            </div>
            <button onClick={handleSignOut} className={styles.signOutBtn}>
              Sign Out
            </button>
          </div>
        ) : (
          <div className={styles.authForms}>
            <div className={styles.tabs}>
              <button 
                className={!isSignUp ? styles.activeTab : styles.tab}
                onClick={() => setIsSignUp(false)}
              >
                Sign In
              </button>
              <button 
                className={isSignUp ? styles.activeTab : styles.tab}
                onClick={() => setIsSignUp(true)}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={isSignUp ? handleSignUp : handleSignIn} className={styles.form}>
              {isSignUp && (
                <input
                  type="text"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={styles.input}
                  required
                />
              )}
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.input}
                required
              />
              <input
                type="password"
                placeholder="Password (min 6 characters)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={styles.input}
                required
                minLength={6}
              />
              <button type="submit" className={styles.submitBtn}>
                {isSignUp ? 'Sign Up' : 'Sign In'}
              </button>
            </form>

            <div className={styles.divider}>OR</div>

            <div className={styles.socialButtons}>
              <button onClick={handleGoogleSignIn} className={styles.socialBtn}>
                <svg className={styles.socialIcon} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Continue with Google
              </button>
              <button onClick={handleGithubSignIn} className={styles.socialBtn}>
                <svg className={styles.socialIcon} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                Continue with GitHub
              </button>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--muted)', marginTop: '1rem', textAlign: 'center' }}>
              Note: Configure OAuth providers in Supabase Dashboard
            </p>
          </div>
        )}

        {message && (
          <div className={styles.message}>
            {message}
          </div>
        )}

        <div className={styles.info}>
          <h3>Auth Status:</h3>
          <p>Session: {user ? '✅ Active' : '❌ Not authenticated'}</p>
          <p>Provider: <code>Supabase Auth</code></p>
        </div>
      </div>
    </div>
  )
}
