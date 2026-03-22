import React, { useState } from 'react'

// Google SSO icon
function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
      <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
      <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
      <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 6.29C4.672 4.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
    </svg>
  )
}

export default function ZukenLogin({ error }) {
  const [hovering, setHovering] = useState(false)

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--color-bg-base)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '32px',
      fontFamily: 'var(--font-body)',
    }}>
      {/* Subtle grid background */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(var(--color-grid-line) 1px, transparent 1px),
          linear-gradient(90deg, var(--color-grid-line) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'relative', zIndex: 1,
        background: 'var(--color-bg-card)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-xl)',
        padding: '52px 44px',
        width: '100%',
        maxWidth: 400,
        textAlign: 'center',
      }}>
        {/* Logo mark — subtle, no text branding that reveals this is zukelabs.com staff */}
        <div style={{
          width: 44, height: 44,
          background: 'var(--color-acid)',
          borderRadius: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 32px',
        }}>
          <svg width="22" height="22" viewBox="0 0 16 16" fill="none">
            <path d="M3 13L8 3L13 13H10L8 9L6 13H3Z" fill="var(--color-text-inverse)" />
          </svg>
        </div>

        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 22,
          fontWeight: 700,
          color: 'var(--color-text-primary)',
          letterSpacing: '-0.02em',
          marginBottom: 8,
        }}>
          Zuken Access
        </h1>

        <p style={{
          fontSize: 13,
          color: 'var(--color-text-muted)',
          marginBottom: 36,
          lineHeight: 1.6,
        }}>
          Sign in with your company account to continue.
        </p>

        {/* Error message */}
        {error && (
          <div style={{
            background: 'rgba(255, 71, 87, 0.1)',
            border: '1px solid rgba(255, 71, 87, 0.3)',
            borderRadius: 'var(--radius-md)',
            padding: '10px 16px',
            marginBottom: 20,
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            color: 'var(--color-error)',
          }}>
            {error === 'no_auth' ? 'Authentication failed. Please try again.' :
             error === 'access_denied' ? 'Access denied. @zukelabs.com accounts only.' :
             'Something went wrong. Please try again.'}
          </div>
        )}

        {/* Google SSO button — uses POST via form to respect CSRF protection */}
        <form action="/auth/google_oauth2" method="POST">
          <input type="hidden" name="authenticity_token"
            value={document.querySelector('meta[name="csrf-token"]')?.content || ''} />

          <button
            type="submit"
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              background: hovering ? 'var(--color-bg-card-hover)' : 'var(--color-bg-raised)',
              border: `1px solid ${hovering ? 'var(--color-border-strong)' : 'var(--color-border)'}`,
              borderRadius: 'var(--radius-md)',
              padding: '13px 20px',
              fontFamily: 'var(--font-display)',
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              cursor: 'pointer',
              transition: 'background var(--transition-base), border-color var(--transition-base), transform var(--transition-base)',
              transform: hovering ? 'translateY(-1px)' : 'none',
            }}
          >
            <GoogleIcon />
            Continue with Google
          </button>
        </form>

        <p style={{
          marginTop: 28,
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          color: 'var(--color-text-muted)',
          letterSpacing: '0.05em',
        }}>
          Restricted to @zukelabs.com accounts
        </p>
      </div>
    </div>
  )
}
