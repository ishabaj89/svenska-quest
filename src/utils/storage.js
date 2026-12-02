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

/* ---------- Scores (Person 3) ---------- */
// Person 3 adds saveGame, getStats and getLeaderboard here.