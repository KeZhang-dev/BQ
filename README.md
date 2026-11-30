# BQ

Flashcards for practising behavioural interview questions for IT jobs in New Zealand. Plain HTML + CSS + JavaScript, nothing to install.

## Usage

Open `index.html` in a browser.

- `login.html`: sign in (account is created in the Supabase dashboard; sign-ups are disabled)
- `index.html`: questions as cards in two tabs, Normal (default) and Phone Screen; category chips filter Normal questions. Click a card to view the answer. "Start Practice" opens flip-card mode (click or <kbd>Space</kbd> to flip, arrow keys to move).
- `add.html`: add, edit and delete normal (STAR) questions; export them as JSON.
- `phone.html`: add, edit and delete phone screen questions (question + answer only); export / import a JSON backup.

## Files

- `config.js`: Supabase project URL and publishable key
- `app.js`: shared code (login check, database read / write)
- `style.css`: styles (light theme plus a dark navy theme)
- `theme.js`: light / dark toggle, remembered in the browser
- `favicon.svg`: browser tab icon and logo

Questions are stored in a Supabase (PostgreSQL) table `bq_cards` (the `type` column is `normal` or `phone`), so every device sees the same data after signing in. Row level security only lets signed-in users read or write it. "Export as JSON" downloads a copy.
