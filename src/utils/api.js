import { wordsByLevel } from '../data/words.js'

export const ROUND_SIZE = 10
const REQUEST_TIMEOUT_MS = 3000

async function fetchSupabaseWords(topic, { level, signal }) {
  const projectUrl = import.meta.env?.VITE_SUPABASE_URL?.trim()
  const publishableKey = import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY?.trim()
  if (!projectUrl || !publishableKey?.startsWith('sb_publishable_')) return []

  const url = new URL('/rest/v1/vocabulary', projectUrl)
  url.searchParams.set('select', 'swedish,english')
  url.searchParams.set('topic', 'eq.' + topic)
  url.searchParams.set('difficulty', 'eq.' + level)

  const response = await fetch(url, {
    headers: { apikey: publishableKey },
    signal,
  })
  if (!response.ok) throw new Error('Vocabulary request failed')
  return await response.json()
}

function pickRound(pool) {
  const shuffled = pool.slice()

  for (let index = shuffled.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    const word = shuffled[index]
    shuffled[index] = shuffled[swapIndex]
    shuffled[swapIndex] = word
  }

  return shuffled.slice(0, ROUND_SIZE).map((word) => ({ ...word }))
}

export async function loadVocabulary(topic, level = 'medium', fetchWords = fetchSupabaseWords) {
  // Support the original loadVocabulary(topic, adapter) form.
  if (typeof level === 'function') {
    fetchWords = level
    level = 'medium'
  }

  if (!Object.hasOwn(wordsByLevel, topic) || !Object.hasOwn(wordsByLevel[topic], level)) return []
  const localWords = wordsByLevel[topic][level]

  const controller = new AbortController()
  let timeoutId

  try {
    const timeout = new Promise((resolve) => {
      timeoutId = setTimeout(() => {
        resolve(null)
        controller.abort()
      }, REQUEST_TIMEOUT_MS)
    })
    const response = await Promise.race([
      fetchWords(topic, { level, signal: controller.signal, limit: ROUND_SIZE }),
      timeout,
    ])

    const validWords = []
    const seenWords = new Set()

    if (Array.isArray(response)) {
      for (const word of response) {
        if (typeof word?.swedish !== 'string' || typeof word.english !== 'string') continue

        const swedish = word.swedish.trim()
        const english = word.english.trim()
        const key = swedish.normalize('NFC').toLowerCase()

        if (!swedish || !english || seenWords.has(key)) continue

        seenWords.add(key)
        validWords.push({ swedish, english })
      }
    }

    return pickRound(validWords.length >= ROUND_SIZE ? validWords : localWords)
  } catch {
    return pickRound(localWords)
  } finally {
    clearTimeout(timeoutId)
  }
}
