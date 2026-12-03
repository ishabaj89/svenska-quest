// Keys used in browser localStorage
const USERS_KEY = 'svenskaquest_users'
const CURRENT_USER_KEY = 'svenskaquest_currentUser'

/* ---------- Accounts (Person 1) ---------- */

// Get all saved users from localStorage
export function getUsers() {
  const savedUsers = localStorage.getItem(USERS_KEY)
  if (!savedUsers) {
    return []
  }
  return JSON.parse(savedUsers)
}

// Helper to check if a username already exists
function findUser(username) {
  const cleanName = username.trim().toLowerCase()
  const users = getUsers()
  return users.find((user) => user.username.toLowerCase() === cleanName)
}

// Create a new account and save to localStorage
export function registerUser(username, password) {
  const cleanName = username.trim()

  if (findUser(cleanName)) {
    return { ok: false, error: 'That username is taken. Pick another one.' }
  }

  const users = getUsers()
  const newUser = {
    username: cleanName,
    password: password,
    createdAt: new Date().toISOString(),
  }

  users.push(newUser)
  localStorage.setItem(USERS_KEY, JSON.stringify(users))

  return { ok: true, username: cleanName }
}

// Check username and password when logging in
export function loginUser(username, password) {
  const user = findUser(username)

  if (!user) {
    return { ok: false, error: 'No account with that username. Create one below.' }
  }

  if (user.password !== password) {
    return { ok: false, error: 'Wrong password. Try again.' }
  }

  return { ok: true, username: user.username }
}

// Check who is currently logged in (keeps user logged in on refresh)
export function getCurrentUser() {
  const currentUser = localStorage.getItem(CURRENT_USER_KEY)
  if (!currentUser || !findUser(currentUser)) {
    return null
  }
  return currentUser
}

// Save the logged-in user, or remove them on logout
export function setCurrentUser(username) {
  if (username === null) {
    localStorage.removeItem(CURRENT_USER_KEY)
  } else {
    localStorage.setItem(CURRENT_USER_KEY, username)
  }
}

// Optional helper if you ever want a "Reset All Data" button
export function clearAllStorage() {
  localStorage.clear()
}

//* ---------- Scores (Person 3) ---------- */


// Person 3: Key used to store completed quiz games
const SCORES_KEY = 'svenskaquest_scores'

// Get all saved quiz games from localStorage
function getGames() {
  const savedGames = localStorage.getItem(SCORES_KEY)

  if (!savedGames) {
    return []
  }

  return JSON.parse(savedGames)
}

// Save a completed quiz game
export function saveGame(
  username,
  score,
  correct,
  total,
  topic,
  level
) {
  const games = getGames()

  const newGame = {
    username: username,
    score: score,
    correct: correct,
    total: total,
    topic: topic,
    level: level,
    playedAt: new Date().toISOString(),
  }

  games.push(newGame)

  localStorage.setItem(
    SCORES_KEY,
    JSON.stringify(games)
  )
}

// Get statistics for an individual player
export function getStats(username) {
  const games = getGames()

  const userGames = games.filter(
    (game) =>
      game.username.toLowerCase() ===
      username.toLowerCase()
  )

  const bestScore = userGames.reduce(
    (best, game) => Math.max(best, game.score),
    0
  )

  const wordsLearned = userGames.reduce(
    (total, game) => total + game.correct,
    0
  )

  return {
    bestScore: bestScore,
    games: userGames.length,
    wordsLearned: wordsLearned,
  }
}

// Get the leaderboard ranked by best score
export function getLeaderboard() {
  const users = getUsers()

  return users
    .map((user) => {
      const stats = getStats(user.username)

      return {
        username: user.username,
        bestScore: stats.bestScore,
        games: stats.games,
      }
    })
    .filter((player) => player.games > 0)
    .sort((a, b) => b.bestScore - a.bestScore)
}