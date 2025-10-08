# Goodreads-style Book Review (React + Vite)

This is a minimal React front-end demo that shows a list of books, their reviews, and allows adding a review locally (client-side only).

Files of interest
- `src/App.jsx` — app shell and state management
- `src/components/BookCard.jsx` — displays a book, average rating and reviews
- `src/components/ReviewForm.jsx` — simple review form
- `src/data/books.js` — sample book data

Quick start (PowerShell)

```powershell
# cd into project
cd C:\Users\elapierr\bookreview

# install dependencies
npm install

# start dev server
npm run dev
```

Notes
- This is purely client-side (no backend). Reviews are stored in-memory; they reset on refresh.
- Images use placeholders. Replace `image` URLs in `src/data/books.js` with real covers if desired.

Next steps you might want:
- Persist reviews to a backend (Firebase, REST API, etc.)
- Add sorting, filtering, and pagination
- Add authentication for reviewers

If you want, I can: add tests, wire up a tiny JSON server, or convert this to TypeScript.
