import resultsCrown from '../assets/results-crown.svg'

// Person 3: Results page based on the original Figma design

export default function Results({
  username = '',
  score = 0,
  correct = 0,
  total = 10,
  bestStreak = 0,
  averageTime = 0,
  isPersonalBest = false,
  wrongWords = [],
  leaderboard = [],
  onPlayAgain,
  onHome,
}) {
  return (
    <section className="quest-results">

      {/* Person 3: Final score and personal best */}
      <div className="results-header">
        <img className="results-crown" src={resultsCrown} alt="" />

        <h2>Bra jobbat!</h2>
        <p>Great job, {username}</p>

        <div className="results-score">
          {score} pts
        </div>

        {isPersonalBest && (
          <span className="results-personal-best">
            New personal best
          </span>
        )}
      </div>

      {/* Person 3: Quiz statistics */}
      <div className="results-stats">

        <div className="results-stat">
          <strong>{correct}/{total}</strong>
          <span>Correct</span>
        </div>

        <div className="results-stat">
          <strong>{bestStreak}</strong>
          <span>Best streak</span>
        </div>

        <div className="results-stat">
          <strong>{averageTime.toFixed(1)}s</strong>
          <span>Avg. time</span>
        </div>

      </div>

      {/* Person 3: Incorrectly answered words */}
      <div className="results-practice">
        <h3>Words to practise</h3>

        <div className="results-words">
          {wrongWords.map((word, index) => (
            <span
              className="results-word"
              key={index}
            >
              {word.sv} · {word.en}
            </span>
          ))}
        </div>
      </div>

      {/* Person 3: Leaderboard */}
      <div className="results-leaderboard">
        <h3>Topplista · leaderboard</h3>

        <ol className="leaderboard-list">
          {leaderboard.map((player, index) => {
            const isCurrentUser =
              player.username.toLowerCase() ===
              username.toLowerCase()

            return (
              <li
                key={player.username}
                className={`leaderboard-row ${
                  isCurrentUser ? 'current-player' : ''
                }`}
              >
                <span className="leaderboard-rank">
                  {index + 1}
                </span>

                <span className="leaderboard-name">
                  {player.username}
                  {isCurrentUser && ' (you)'}
                </span>

                <strong className="leaderboard-score">
                  {player.bestScore}
                </strong>
              </li>
            )
          })}
        </ol>
      </div>

      {/* Person 3: Results navigation */}
      <div className="results-actions">

        <button
          type="button"
          className="results-home"
          onClick={onHome}
        >
          ← Back to home
        </button>

        <button
          type="button"
          className="results-play-again"
          onClick={onPlayAgain}
        >
          Play again
        </button>

      </div>

    </section>
  )
}