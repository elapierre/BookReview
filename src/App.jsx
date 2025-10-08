import React, { useState, useMemo } from 'react'
import booksData from './data/books'
import BookCard from './components/BookCard'

export default function App() {
  const [books, setBooks] = useState(booksData)

  const addReview = (bookId, review) => {
    setBooks(prev => prev.map(b => {
      if (b.id !== bookId) return b
      return { ...b, reviews: [review, ...b.reviews] }
    }))
  }

  const averageRating = useMemo(() => {
    const all = books.flatMap(b => b.reviews)
    if (all.length === 0) return 0
    return (all.reduce((s, r) => s + r.rating, 0) / all.length).toFixed(2)
  }, [books])

  return (
    <div className="app">
      <header className="header">
        <img className="logo" src="https://www.holman.com/wp-content/themes/holman/assets/images/hlm.svg" alt="Holman logo" />
        <div className="header-text">
          <h1>Book Reviews</h1>
          <p className="sub">Community reviews  simple React front end demo</p>
          <div className="meta">Overall average rating: <strong>{averageRating}</strong></div>
        </div>
      </header>

      <main className="container">
        {books.map(book => (
          <BookCard key={book.id} book={book} onAddReview={addReview} />
        ))}
      </main>

      <footer className="footer">Built with React + Vite • Demo UI</footer>
    </div>
  )
}
