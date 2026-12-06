import { useRef, useState } from 'react'
import AuthScreen from './components/AuthScreen.jsx'
import Header from './components/Header.jsx'
import { getCurrentUser, setCurrentUser, getStats, getLeaderboard, saveGame } from './utils/storage.js'
import Home from './components/Home.jsx'
import Results from './components/Results.jsx'
import { loadVocabulary } from './utils/api.js'


// App owns the logged-in user and is the only place that switches screens.
// Screens: 'auth' -> 'home'. The quiz and results screens are added here
// when Person 2 and Person 3 merge their parts.
export default function App({ Quiz } = {}) {
  // Lazy start value: read localStorage once, so a refresh keeps you logged in
  const [user, setUser] = useState(() => getCurrentUser())
  const [screen, setScreen] = useState(() => (getCurrentUser() ? 'home' : 'auth'))

  const [round, setRound] = useState(null)
  const [result, setResult] = useState(null)
  const activeRound = useRef(null)

  function handleLogin(username) {
    setCurrentUser(username)
    setUser(username)
    setScreen('home')
  }

  function handleLogout() {
    activeRound.current = null
    setCurrentUser(null)
    setUser(null)
    setScreen('auth')
  }

  // Person 3: Temporary function for testing the Results page.
  // Replace with actual quiz navigation when Person 2 merges the quiz.
  async function handleStart(topic, level) {
    setResult(null)

    if (!Quiz) {
      setScreen('results')
      return
    }

    const nextRound = { topic, level }
    activeRound.current = nextRound
    setScreen('loading')

    const words = await loadVocabulary(topic, level)
    if (activeRound.current !== nextRound) return

    nextRound.words = words
    setRound(nextRound)
    setScreen('quiz')
  }

  function handleComplete({ score, correct, total, bestStreak, averageTime, wrongWords }) {
    if (!round || activeRound.current !== round) return
    activeRound.current = null

    let isPersonalBest = false
    let saveError = false

    try {
      const previousStats = getStats(user)
      saveGame(user, score, correct, total, round.topic, round.level)
      isPersonalBest = previousStats.games === 0 || score > previousStats.bestScore
    } catch {
      saveError = true
    }

    setResult({ score, correct, total, bestStreak, averageTime, wrongWords, isPersonalBest, saveError })
    setScreen('results')
  }

  // Person 3: Return to the Home page from Results.
  function handleHome() {
    activeRound.current = null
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
        {screen === 'loading' && (
          <section aria-busy="true">
            <p role="status">Loading vocabulary…</p>
            <button type="button" className="btn btn--outline" onClick={handleHome}>
              Cancel
            </button>
          </section>
        )}

        {screen === 'quiz' && Quiz && (
          <Quiz
            topic={round.topic}
            level={round.level}
            words={round.words}
            onComplete={handleComplete}
            onCancel={handleHome}
          />
        )}

        {/* Person 3: Temporary Results page with sample data.
            Replace sample values with actual quiz results
            after merging with Person 2. */}
        {screen === 'results' && (
          <>
            {result?.saveError && <p role="status">Your score could not be saved.</p>}
            <Results
              username={user}
              {...(result ?? {
                score: 180,
                correct: 8,
                total: 10,
                bestStreak: 5,
                averageTime: 6.2,
                isPersonalBest: true,
                wrongWords: [
                  { sv: 'ett päron', en: 'a pear' },
                  { sv: 'en gurka', en: 'a cucumber' },
                ],
              })}
              leaderboard={result?.saveError ? [] : getLeaderboard()}
              onPlayAgain={Quiz ? () => handleStart(round.topic, round.level) : handleHome}
              onHome={handleHome}
            />
          </>
        )}
      </main>
    </div>
  )
}

  