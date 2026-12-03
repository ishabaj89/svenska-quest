import { useState } from 'react'
import AuthScreen from './components/AuthScreen.jsx'
import Header from './components/Header.jsx'
import { LogOutIcon } from './components/Icons.jsx'
import WordOfTheDay from './components/WordOfTheDay.jsx'
import { getCurrentUser, setCurrentUser } from './utils/storage.js'

import Quiz from './components/Quiz.jsx'

// App owns the logged-in user and is the only place that switches screens.
// Screens: 'auth' -> 'home' -> 'quiz'.
export default function App() {
  // Lazy start value: read localStorage once, so a refresh keeps you logged in
  const [user, setUser] = useState(() => getCurrentUser())
  const [screen, setScreen] = useState(() => (getCurrentUser() ? 'home' : 'auth'))

  function handleLogin(username) {
    setCurrentUser(username)
    setUser(username)
    setScreen('home')
  }

  function handleLogout() {
    setCurrentUser(null)
    setUser(null)
    setScreen('auth')
  }

  if (!user || screen === 'auth') {
    return <AuthScreen onLogin={handleLogin} />
  }

  return (
    <div className={`app app--${screen}`}>
      <Header username={user} onLogout={handleLogout} />
      <main className="app-main">
        {/* Placeholder home: replace this section with Person 3's <Home /> when it is merged */}
        {screen === 'home' && (
          <section className="welcome">
            <h1 className="welcome-title">Hej, {user}!</h1>
            <p className="welcome-text">You are logged in. Topics and the quiz are coming soon.</p>
            <WordOfTheDay variant="card" />
            <button
              type="button"
              className="btn"
              onClick={() => setScreen('quiz')}
            >
              Start Quiz
            </button>
            {/* The Header is hidden on phones, so phones get their own Log out button here */}
            <button type="button" className="btn btn--outline btn--full welcome-logout" onClick={handleLogout}>
              <LogOutIcon size={18} />
              Log out
            </button>
          </section>
        )}

        {screen === 'quiz' && <Quiz onBack={() => setScreen('home')} />}
      </main>
    </div>
  )
}
