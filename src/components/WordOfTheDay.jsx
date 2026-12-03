// The "ord för dagen" box (owner: Person 1)
const WORDS_OF_THE_DAY = [
  { sv: 'fika', en: 'A coffee break with something sweet, usually with friends.' },
  { sv: 'lagom', en: 'Not too much, not too little. Just right.' },
  { sv: 'mysig', en: 'Cosy and warm, like candles on a dark evening.' },
  { sv: 'smörgås', en: 'An open sandwich: one slice of bread with toppings.' },
  { sv: 'älg', en: 'A moose, the big animal on Swedish road signs.' },
  { sv: 'gökotta', en: 'Waking up early to go out and hear the birds sing.' },
  { sv: 'mångata', en: 'The road-like reflection of the moon on water.' },
  { sv: 'sambo', en: 'A partner you live with but are not married to.' },
  { sv: 'tack', en: 'Thank you. Swedes say it a lot.' },
  { sv: 'allemansrätten', en: 'The right for everyone to walk and camp in nature.' },
]

// Same word all day, a new one tomorrow. Uses the player's own date,
// so the word changes at their midnight.
function getTodayIndex() {
  const now = new Date()
  const dayNumber = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / (1000 * 60 * 60 * 24))
  return dayNumber % WORDS_OF_THE_DAY.length
}

// variant 'card' = the blue box on phones, 'chips' = a row of words on the desktop login page
export default function WordOfTheDay({ variant = 'card' }) {
  const todayIndex = getTodayIndex()
  const today = WORDS_OF_THE_DAY[todayIndex]

  if (variant === 'chips') {
    // Today's word plus the next four, today's in yellow
    const chips = [0, 1, 2, 3, 4].map((offset) => WORDS_OF_THE_DAY[(todayIndex + offset) % WORDS_OF_THE_DAY.length])
    return (
      <ul className="wotd-chips" aria-label="Swedish words">
        {chips.map((word, i) => (
          <li key={word.sv} className={i === 0 ? 'wotd-chip wotd-chip--today' : 'wotd-chip'} title={word.en} lang="sv">
            {word.sv}
          </li>
        ))}
      </ul>
    )
  }

  return (
    <section className="wotd-card">
      <span className="wotd-label">Ord för dagen · word of the day</span>
      <p className="wotd-word" lang="sv">
        {today.sv}
      </p>
      <p className="wotd-meaning">{today.en}</p>
    </section>
  )
}
