import React, { useMemo } from 'react'
import ReviewForm from './ReviewForm'

function Stars({ value }) {
  const full = Math.round(value)
  return (
    <span className="stars" aria-label={`Rating ${value}`}>
      {'★'.repeat(full)}{'☆'.repeat(5 - full)}
    </span>
  )
}

export default function BookCard({ book, onAddReview }) {
  const avg = useMemo(() => {
    if (!book.reviews || book.reviews.length === 0) return 0
    return (book.reviews.reduce((s, r) => s + r.rating, 0) / book.reviews.length).toFixed(2)
  }, [book])

  const handleSubmit = (review) => {
    onAddReview(book.id, review)
  }

  return (
    <article className="book">
      <img className="cover" src={book.image} alt={`${book.title} cover`} />
      <div className="info">
        <h2 className="title">{book.title}</h2>
        <div className="author">by {book.author}</div>
        <div className="desc">{book.description}</div>

        <div className="rating-row">
          <Stars value={avg} />
          <span className="avg">{avg} ({book.reviews.length} reviews)</span>
        </div>

        <ReviewForm onSubmit={handleSubmit} />

        <div className="reviews">
          {book.reviews.map((r, i) => (
            <div className="review" key={i}>
              <div className="review-head">
                <strong>{r.reviewer}</strong>
                <span className="r-stars">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                <span className="r-date">{r.date}</span>
              </div>
              <div className="r-text">{r.text}</div>
            </div>
          ))}
          {book.reviews.length === 0 && <div className="no-reviews">No reviews yet — be the first!</div>}
        </div>
      </div>
    </article>
  )
}
