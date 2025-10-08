import React, { useState } from 'react'

export default function ReviewForm({ onSubmit }) {
  const [name, setName] = useState('')
  const [rating, setRating] = useState(5)
  const [text, setText] = useState('')

  const handle = (e) => {
    e.preventDefault()
    if (!name.trim() || !text.trim()) return
    const review = {
      reviewer: name.trim(),
      rating: Number(rating),
      text: text.trim(),
      date: new Date().toLocaleDateString()
    }
    onSubmit(review)
    setName('')
    setRating(5)
    setText('')
  }

  return (
    <form className="review-form" onSubmit={handle}>
      <div className="row">
        <input placeholder="Your name" value={name} onChange={e => setName(e.target.value)} />
        <select value={rating} onChange={e => setRating(e.target.value)}>
          <option value={5}>5 — Excellent</option>
          <option value={4}>4 — Very good</option>
          <option value={3}>3 — Good</option>
          <option value={2}>2 — Fair</option>
          <option value={1}>1 — Poor</option>
        </select>
      </div>
      <textarea placeholder="Write your review" value={text} onChange={e => setText(e.target.value)} />
      <div className="form-actions">
        <button type="submit">Add review</button>
      </div>
    </form>
  )
}
