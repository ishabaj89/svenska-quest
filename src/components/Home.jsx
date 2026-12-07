import { useState } from 'react'
import { topics, levels } from '../data/words.js'
import { ROUND_SIZE } from '../utils/api.js'
import StatTile from './StatTile.jsx'
import { LogOutIcon } from './Icons.jsx'

export default function Home({
  username,
  onLogout,
  onStart,
  stats = {}
}) {
  const [topic, setTopic] = useState('food')
  const [level, setLevel] = useState('medium')

  return (
    <section className="quest-home">

      {/* Player greeting */}
      <div className="home-greeting">
        <div className="home-avatar">
          {username.charAt(0).toUpperCase()}
        </div>

        <div className="home-user">
          <span>Hej igen,</span>
          <h2>{username}</h2>
        </div>

        <button
          type="button"
          className="home-logout"
          onClick={onLogout}
        >
          <LogOutIcon size={18} />
          Log out
        </button>
      </div>

      {/* Player statistics */}
      <div className="home-stats">
        <StatTile
          value={stats.bestScore ?? 0}
          label="Best score"
        />

        <StatTile
          value={stats.games ?? 0}
          label="Games"
        />

        <StatTile
          value={stats.wordsLearned ?? 0}
          label="Words learned"
        />
      </div>

      {/* Topic selection */}
      <h2 className="home-heading">
        Välj ett ämne · pick a topic
      </h2>

      <div className="home-topics">
        {topics.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`home-topic ${
              topic === item.id ? 'selected' : ''
            }`}
            aria-pressed={topic === item.id}
            onClick={() => setTopic(item.id)}
          >
            <strong>{item.swedish}</strong>
            <span>{item.english}</span>
          </button>
        ))}
      </div>

      {/* Difficulty selection */}
      <h2 className="home-heading">
        Nivå · level
      </h2>

      <div className="home-levels">
        {levels.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`home-level ${
              level === item.id ? 'selected' : ''
            }`}
            aria-pressed={level === item.id}
            onClick={() => setLevel(item.id)}
          >
            {item.swedish}
          </button>
        ))}
      </div>

      {/* Start quiz */}
      <button
        type="button"
        className="home-start"
        onClick={() => onStart(topic, level)}
      >
        Start quiz · {ROUND_SIZE} words
        <span aria-hidden="true"> →</span>
      </button>

    </section>
  )
}