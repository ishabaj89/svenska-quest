import { useState } from 'react'
import { loginUser, registerUser } from '../utils/storage.js'
import { AlertIcon, BackIcon, CrownIcon } from './Icons.jsx'
import WordOfTheDay from './WordOfTheDay.jsx'

// One form with two modes: 'login' and 'signup'
export default function AuthScreen({ onLogin }) {
  const [mode, setMode] = useState('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [repeat, setRepeat] = useState('')
  const [error, setError] = useState('')
  // Which field the error belongs to, so it can get a red border
  const [errorField, setErrorField] = useState('')

  const isSignup = mode === 'signup'

  function switchMode(newMode) {
    setMode(newMode)
    setPassword('')
    setRepeat('')
    setError('')
    setErrorField('')
  }

  function showError(message, field) {
    setError(message)
    setErrorField(field)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const name = username.trim()

    if (!name || !password || (isSignup && !repeat)) {
      showError('Please fill in all the fields.', !name ? 'username' : !password ? 'password' : 'repeat')
      return
    }

    if (isSignup) {
      if (name.length < 3) return showError('The username needs at least 3 characters.', 'username')
      if (password.length < 4) return showError('The password needs at least 4 characters.', 'password')
      if (password !== repeat) return showError("The passwords don't match.", 'repeat')
      const result = registerUser(name, password)
      if (!result.ok) return showError(result.error, 'username')
      onLogin(result.username)
    } else {
      const result = loginUser(name, password)
      if (!result.ok) {
        return showError(result.error, result.error.startsWith('Wrong') ? 'password' : 'username')
      }
      onLogin(result.username)
    }
  }

  function inputClass(field) {
    return errorField === field ? 'input input--error' : 'input'
  }

  return (
    <div className="auth">
      {/* Left side on desktop, top part on phones */}
      <aside className="auth-hero">
        <div className="logo">
          <span className="logo-badge">
            <CrownIcon size={28} />
          </span>
          <span className="logo-text">Svenska Quest</span>
        </div>
        <div className="auth-hero-desktop">
          <h1 className="auth-hero-title">
            Learn Swedish, <span>one word at a time.</span>
          </h1>
          <p className="auth-hero-text">Race the clock, build a streak and see your name on the leaderboard.</p>
          <WordOfTheDay variant="chips" />
        </div>
      </aside>

      <section className="auth-panel">
        {isSignup ? (
          <button type="button" className="icon-btn" onClick={() => switchMode('login')} aria-label="Back to log in">
            <BackIcon size={22} />
          </button>
        ) : (
          <div className="auth-wotd">
            <WordOfTheDay variant="card" />
          </div>
        )}

        <h2 className="auth-title">{isSignup ? 'Skapa konto' : 'Hej! Välkommen tillbaka'}</h2>
        <p className="auth-subtitle">
          {isSignup
            ? 'Create an account to save your scores and climb the leaderboard.'
            : 'Log in to keep your streak going.'}
        </p>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <label className="field">
            <span className="field-label">Username</span>
            <input
              className={inputClass('username')}
              type="text"
              autoComplete="username"
              placeholder="e.g. alex"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            {isSignup && <span className="field-hint">At least 3 characters</span>}
          </label>

          <label className="field">
            <span className="field-label">Password</span>
            <input
              className={inputClass('password')}
              type="password"
              autoComplete={isSignup ? 'new-password' : 'current-password'}
              placeholder="••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {isSignup && <span className="field-hint">At least 4 characters</span>}
          </label>

          {isSignup && (
            <label className="field">
              <span className="field-label">Repeat password</span>
              <input
                className={inputClass('repeat')}
                type="password"
                autoComplete="new-password"
                placeholder="••••••"
                value={repeat}
                onChange={(e) => setRepeat(e.target.value)}
              />
            </label>
          )}

          {error && (
            <div className="auth-error" role="alert">
              <AlertIcon size={20} />
              <span>{error}</span>
            </div>
          )}

          <button type="submit" className={isSignup ? 'btn btn--yellow btn--full' : 'btn btn--blue btn--full'}>
            {isSignup ? 'Create account' : 'Log in'}
          </button>
        </form>

        <p className="auth-switch">
          {isSignup ? 'Already have an account?' : 'New here?'}{' '}
          <button type="button" className="link-btn" onClick={() => switchMode(isSignup ? 'login' : 'signup')}>
            {isSignup ? 'Log in' : 'Create an account'}
          </button>
        </p>
        {!isSignup && <p className="auth-note">Your account is saved in this browser only.</p>}
      </section>
    </div>
  )
}
