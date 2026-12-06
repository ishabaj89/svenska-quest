# Svenska Quest

An interactive Swedish language-learning game built with React, JavaScript, HTML and CSS. Features include user registration and login, vocabulary practice, translation API integration, scoring, and a responsive user interface. Developed collaboratively by a team of three.

The player sees a Swedish word and picks the English meaning before the timer runs out. Fast answers score more, three right in a row lights the streak flame, and the best scores go on the leaderboard.

> **Status:** this branch has the Person 1 part: project setup, log in, create account, word of the day and the header. After logging in you see a simple welcome screen; the topic picker, quiz and results are added by Person 2 and Person 3.

## How to run

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install      # once, downloads React and Vite
npm run dev      # starts the app at http://localhost:5173
npm run lint     # checks the code, run it before you push
npm run build    # makes the finished site in dist/
```

## How to use

1. Create an account (username 3+ characters, password 4+ characters) or log in.
2. You are taken to the welcome screen. Refresh the page: you stay logged in.
3. Press **Log out** to go back to the login screen.

## Project structure

```
src/
  App.jsx               screen switching, logged-in user        (Person 1)
  main.jsx              starts React                            (Person 1)
  index.css             all styles, one section per person      (shared)
  utils/storage.js      accounts (Person 1), scores (Person 3)
  components/
    AuthScreen.jsx      log in / create account form            (Person 1)
    WordOfTheDay.jsx    "ord för dagen" box and its word list   (Person 1)
    Header.jsx          top bar with log out                    (Person 1)
    Icons.jsx           small SVG icons                         (Person 2)
```

Still to come from the team:

| Person | Files |
| ------ | ----- |
| Person 2 | `Quiz.jsx`, `Timer.jsx`, `QuestionCard.jsx`, `AnswerButton.jsx`, `Feedback.jsx`, the rest of `Icons.jsx`, the quiz part of `index.css` |
| Person 3 | `data/words.js`, `utils/api.js`, `Home.jsx`, `StatTile.jsx`, `Results.jsx`, the scores part of `storage.js`, the home and results part of `index.css` |

When `Home.jsx` is ready, replace the placeholder `welcome` section in `App.jsx` with `<Home />`, and add the `quiz` and `results` screens there too.

## How the course requirements are met (Person 1 part)

| Requirement | Where |
| ----------- | ----- |
| **Login + create account** | `AuthScreen.jsx` with validation and clear error messages (empty fields, short username or password, passwords that don't match, taken username, unknown user, wrong password). The field with the problem gets a red border. |
| **localStorage** | Only `utils/storage.js` touches it. Keys start with `svenskaquest_` (`_users`, `_currentUser`). Data is saved with `JSON.stringify` and read with `JSON.parse` inside `try/catch`, so broken data never crashes the app. The logged-in user is remembered after a refresh. |
| **React components** | One component per file in `src/components/`. Data goes down as props, actions go up through `onSomething` callbacks. Only `App.jsx` switches screens. No direct DOM changes. |
| **Interactive elements with feedback** | Error box with icon, red input borders, hover, focus and pressed states on every button. |
| **Responsive design** | Phone first, with a media query at 960px: on desktop the login screen splits into a blue half and a form half, and the blue header bar appears. Flexbox and grid, `rem` and `%` units, buttons at least 44px tall. |
| **useState** | All changing data is in `useState` and only changed with setters. `App.jsx` reads the saved user once with a lazy start value. |

## Important: passwords

Passwords are saved as **plain text** in the browser's localStorage. That is only acceptable for this coursework. A real app must never store passwords like this: it needs a server that stores hashed passwords.

## Person 2 quiz handoff

Import your quiz in `src/main.jsx` and render `<App Quiz={Quiz} />` inside
the existing `StrictMode`. App loads vocabulary before mounting the quiz and
passes these props.

| Prop | How to use it |
| --- | --- |
| `topic` and `level` | The selected topic ID and difficulty ID, such as `animals` and `hard`. |
| `words` | Ten unique `{ swedish, english }` entries for the round. Use this array as the question pool and `words.length` as the total. |
| `onComplete` | Call with `{ score, correct, total, bestStreak, averageTime, wrongWords }` when the round finishes. Supply numeric values and average time in seconds. Use `{ sv, en }` for each missed word, or an empty array for a perfect round. |
| `onCancel` | Call to return to Home before the round finishes. |

App saves the completed round and shows Results. **Play again** loads a fresh
sample for the same topic and level. **New topic** returns to Home. Until the
quiz is connected, Start opens the sample Results without saving a score.

For standalone quiz testing, `await loadVocabulary('animals', 'hard')`
returns the same entry format. The loader falls back to the selected local
pool after a failed request, a three-second timeout, or fewer than ten usable
remote entries. `words[topic]` is still available for existing topic-only
callers. Use the loader or the `words` prop for difficulty-specific rounds.

## Set up the Supabase vocabulary project

1. Open the [Supabase Dashboard](https://supabase.com/dashboard), sign in, and
   select **New project**. Choose an organization on the **Free** plan, name
   the project `svenska-quest`, and choose a nearby region. Generate a
   database password and save it privately. Create the project and wait for
   provisioning.
2. Open **SQL Editor**, create a new query, paste the full contents of
   [supabase/vocabulary.sql](supabase/vocabulary.sql), and click **Run**.
   The script creates the table, enables Row Level Security, grants
   read-only access to the browser roles, and seeds 216 entries.
3. In **Integrations → Data API**, confirm the Data API is enabled and
   `public` is exposed. If your project lists individual exposed tables,
   expose `vocabulary`.
4. Open **Connect** and copy the project URL and the publishable key
   (`sb_publishable_…`). You can also find the key in **Settings → API Keys**.
   Copy `.env.example` to `.env.local` in the repository root and fill in
   `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. Keep database
   passwords, secret keys, and service-role keys out of frontend variables.
   Git ignores `.env.local` through the existing `*.local` rule.
5. Restart `npm run dev` so Vite picks up the environment. Teammates
   who need the online vocabulary can use the same project URL and
   publishable key in their own `.env.local`. Without those values,
   the app uses local vocabulary.

### Verify the hosted API

Run the following from the repository root after setting up the project.
This checks the hosted REST endpoint directly, so local fallback cannot hide
an API or policy configuration problem.

```bash
node --env-file=.env.local --input-type=module <<'JS'
import assert from 'node:assert/strict'
import { topics, levels } from './src/data/words.js'

for (const { id: topic } of topics) {
  for (const { id: level } of levels) {
    const url = new URL('/rest/v1/vocabulary', process.env.VITE_SUPABASE_URL)
    url.searchParams.set('select', 'swedish,english,topic,difficulty')
    url.searchParams.set('topic', 'eq.' + topic)
    url.searchParams.set('difficulty', 'eq.' + level)
    const response = await fetch(url, {
      headers: { apikey: process.env.VITE_SUPABASE_PUBLISHABLE_KEY },
      signal: AbortSignal.timeout(5000),
    })
    assert.ok(response.ok, topic + '/' + level + ' returned HTTP ' + response.status)
    const rows = await response.json()
    assert.ok(rows.every(row => row.topic === topic && row.difficulty === level))
    assert.ok(new Set(rows.map(row => row.swedish.trim().toLowerCase())).size >= 10)
    console.log(topic + '/' + level + ' returned ' + rows.length + ' rows')
  }
}
JS
```
