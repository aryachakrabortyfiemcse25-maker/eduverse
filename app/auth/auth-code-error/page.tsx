export default function AuthCodeError() {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '100vh',
      padding: '2rem',
      textAlign: 'center'
    }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Authentication Error</h1>
      <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
        There was an error during authentication. Please try again.
      </p>
      <a 
        href="/auth-test" 
        style={{
          padding: '0.75rem 1.5rem',
          background: 'linear-gradient(135deg, var(--primary), var(--accent))',
          color: 'white',
          borderRadius: '12px',
          textDecoration: 'none',
          fontWeight: 600
        }}
      >
        Back to Sign In
      </a>
    </div>
  )
}
