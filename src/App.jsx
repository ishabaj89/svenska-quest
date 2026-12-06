import { useState } from 'react'
import AuthScreen from './components/AuthScreen.jsx'
import Header from './components/Header.jsx'
import { LogOutIcon } from './components/Icons.jsx'
import WordOfTheDay from './components/WordOfTheDay.jsx'
import { getCurrentUser, setCurrentUser, getStats, getLeaderboard } from './utils/storage.js'
import Home from './components/Home.jsx'
import Results from './components/Results.jsx'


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

  // Person 3: Temporary function for testing the Results page.
  // Replace with actual quiz navigation when Person 2 merges the quiz.
  function handleStart(topic, level) {
    console.log('Selected topic:', topic)
    console.log('Selected level:', level)

    setScreen('results')
  }

  // Person 3: Return to the Home page from Results.
  function handleHome() {
    setScreen('home')
  }

  if (!user || screen === 'auth') {
    return <AuthScreen onLogin={handleLogin} />
  }

  return (
    <div className={`app app--${screen}`}>
      <Header username={user} onLogout={handleLogout} />

      <main className="app-main">

        {/* Person 3: Home page and quiz selection */}
        {screen === 'home' && (
          <Home
            username={user}
            onLogout={handleLogout}
            onStart={handleStart}
            stats={getStats(user)}
          />
        )}

        {screen === 'quiz' && <Quiz onBack={() => setScreen('home')} />}

{/* Person 3: Temporary Results page with sample data.
    Replace sample values with actual quiz results
    after merging with Person 2. */}
{screen === 'results' && (
  <Results
    username={user}
    score={180}
    correct={8}
    total={10}
    bestStreak={5}
    averageTime={6.2}
    isPersonalBest={true}
    wrongWords={[
      { sv: 'ett päron', en: 'a pear' },
      { sv: 'en gurka', en: 'a cucumber' },
    ]}
    leaderboard={[
      { username: 'sara', bestScore: 240 },
      { username: user, bestScore: 180 },
      { username: 'omar', bestScore: 150 },
    ]}
    onPlayAgain={handleHome}
    onHome={handleHome}
  />
)}
      </main>
    </div>
  )
}

  