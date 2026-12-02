// The ONLY file that talks to localStorage. Components call these functions instead.
// Note: passwords are saved as plain text. That is fine for coursework only,
// never do this in a real app.

const USERS_KEY = 'svenskaquest_users'
const CURRENT_USER_KEY = 'svenskaquest_currentUser'

// Read a value and turn it back into data. Broken or missing data gives the fallback.
function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage can be full or blocked (private mode). The game still works, it just does not save.
  }
}

/* ---------- Accounts (Person 1) ---------- */

export function getUsers() {
  const users = readJSON(USERS_KEY, [])
  return Array.isArray(users) ? users : []
}

function findUser(username) {
  const name = username.trim().toLowerCase()
  return getUsers().find((user) => user.username.toLowerCase() === name)
}

// Returns { ok: true, username } or { ok: false, error: 'message' }
export function registerUser(username, password) {
  const name = username.trim()
  if (findUser(name)) {
    return { ok: false, error: 'That username is taken. Pick another one.' }
  }
  const newUser = { username: name, password, createdAt: new Date().toISOString() }
  writeJSON(USERS_KEY, [...getUsers(), newUser])
  return { ok: true, username: name }
}

// Returns { ok: true, username } or { ok: false, error: 'message' }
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

export function getCurrentUser() {
  const name = readJSON(CURRENT_USER_KEY, null)
  // Only remember users that still exist
  if (typeof name !== 'string' || !findUser(name)) return null
  return name
}

// Pass null to log out
export function setCurrentUser(username) {
  if (username === null) {
    try {
      localStorage.removeItem(CURRENT_USER_KEY)
    } catch {
      // ignore
    }
    return
  }
  writeJSON(CURRENT_USER_KEY, username)
}

/* ---------- Scores (Person 3) ---------- */
// Person 3 adds saveGame, getStats and getLeaderboard here.
