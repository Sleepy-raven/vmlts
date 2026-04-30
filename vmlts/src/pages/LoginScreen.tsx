import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import styles from './LoginScreen.module.css'

export default function LoginScreen() {
  const { login }               = useAuth()
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState(false)
  const [tapCount, setTapCount] = useState(0)
  const [adminUnlocked, setAdminUnlocked] = useState(false)
  const [adminHint, setAdminHint]         = useState('')

  const handleLogin = () => {
    const ok = login(email, password)
    if (!ok) setError(true)
    else setError(false)
  }

  const fillDemo = () => {
    setError(false)
    setEmail('user@vmlts.com')
    setPassword('user123')
  }

  const fillAdmin = () => {
    setError(false)
    setEmail('admin@vmlts.com')
    setPassword('admin123')
  }

  // Hidden: tap logo 5 times to reveal admin pill
  const handleLogoTap = () => {
    const next = tapCount + 1
    setTapCount(next)
    const remaining = 5 - next
    if (remaining > 0 && remaining <= 2) {
      setAdminHint(`${remaining} more…`)
      setTimeout(() => setAdminHint(''), 900)
    }
    if (next >= 5) {
      setAdminUnlocked(true)
      setAdminHint('')
      setTapCount(0)
    }
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.inner}>

        <div className={styles.logoWrap}>
          <div
            className={styles.logoIcon}
            onClick={handleLogoTap}
            style={{ cursor: 'default', userSelect: 'none' }}
          >
            <svg width="28" height="28" viewBox="0 0 44 44" fill="none"
                 stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="4,32 14,18 22,26 32,10 40,16" />
            </svg>
          </div>

          {adminHint && <p className={styles.hint}>{adminHint}</p>}

          <h1 className={styles.title}>Welcome back</h1>
          <p className={styles.sub}>Sign in to your VMLTS account</p>
        </div>

        {/* Demo pill(s) */}
        <p className={styles.demoLabel}>Try a demo account</p>
        <div className={styles.demoPills}>
          <button className={styles.pill} onClick={fillDemo}>
            <span className={styles.pillRole}>Learner Demo</span>
            <span className={styles.pillEmail}>user@vmlts.com</span>
          </button>
          {adminUnlocked && (
            <button className={`${styles.pill} ${styles.adminPill}`} onClick={fillAdmin}>
              <span className={styles.pillRole}>⚙ Admin</span>
              <span className={styles.pillEmail}>admin@vmlts.com</span>
            </button>
          )}
        </div>

        <div className={styles.divider}><span>or enter credentials</span></div>

        <label className={styles.label}>Email</label>
        <input
          className={styles.input}
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={e => { setEmail(e.target.value); setError(false) }}
        />

        <label className={styles.label} style={{ marginTop: '1rem' }}>Password</label>
        <input
          className={styles.input}
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={e => { setPassword(e.target.value); setError(false) }}
          onKeyDown={e => e.key === 'Enter' && handleLogin()}
        />

        {error && <p className={styles.err}>Invalid credentials. Please try again.</p>}

        <button className={styles.loginBtn} onClick={handleLogin}>Sign In</button>
      </div>
    </div>
  )
}
