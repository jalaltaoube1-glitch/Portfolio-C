
import { useState } from 'react'

const API_URL = 'http://localhost:3001'

function ReviewForm({ onSubmit }) {
  const [productTitle, setProductTitle] = useState('')
  const [reviewText, setReviewText] = useState('')
  const [rating, setRating] = useState('3')

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(`${API_URL}/api/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          productTitle,
          reviewText,
          rating: Number(rating)
        })
      })

      if (!response.ok) {
        throw new Error('Failed to post review')
      }

      onSubmit({
        id: Date.now(),
        productTitle,
        reviewText,
        rating: Number(rating)
      })

      setProductTitle('')
      setReviewText('')
      setRating('3')

    } catch (error) {
      console.error('Error posting review:', error)
      alert('Unable to post review. Please try again.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="review-form">
      <h3>Write a Review</h3>

      <input
        type="text"
        placeholder="Product title"
        value={productTitle}
        onChange={(e) => setProductTitle(e.target.value)}
        required
      />

      <textarea
        placeholder="Write your review..."
        value={reviewText}
        onChange={(e) => setReviewText(e.target.value)}
        required
      />

      <select
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      >
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
      </select>

      <button type="submit">Post Review</button>
    </form>
  )
}

export default ReviewForm

