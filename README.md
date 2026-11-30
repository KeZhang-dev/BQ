# BQ Lab

Flashcards for practising behavioural interview questions for IT jobs in New Zealand. Plain HTML + CSS + JavaScript, nothing to install.

## Usage

Open `index.html` in a browser.

- `login.html`: sign in (account is created in the Supabase dashboard; sign-ups are disabled)
- `index.html` (Practice): questions as cards in two tabs, Normal Question (default) and Phone Screen; category chips filter Normal questions. Click a card to view the answer. "Start Practice" opens flip-card mode (click or <kbd>Space</kbd> to flip, arrow keys to move).
- `add.html` (Cards): add, edit and delete questions in two tabs, Normal Question (with category and STAR template) and Phone Screen (question + answer only); export the open tab as JSON.
- `about.html` (About): what the app is for and who it is for.

## Files

- `config.js`: Supabase project URL and publishable key
- `app.js`: shared code (login check, database read / write)
- `style.css`: styles (light theme plus a dark navy theme)
- `theme.js`: light / dark toggle, remembered in the browser
- `logo.png`: header / footer logo; `favicon.png`, `apple-touch-icon.png`: browser and home-screen icons (all generated from `BQ- logo.png`)

Questions are stored in a Supabase (PostgreSQL) table `bq_cards` (the `type` column is `normal` or `phone`), so every device sees the same data after signing in. Row level security only lets signed-in users read or write it. "Export as JSON" downloads a copy.
