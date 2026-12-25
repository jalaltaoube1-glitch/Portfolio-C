
import { useState, useEffect } from 'react'
import ReviewForm from './ReviewForm'

const API_URL = 'http://localhost:3001'

function ReviewList() {
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch(`${API_URL}/api/reviews`)

        if (!response.ok) {
          throw new Error('Failed to fetch reviews')
        }

        const data = await response.json()
        setReviews(data)
      } catch (error) {
        console.error('Error fetching reviews:', error)
      }
    }

    fetchReviews()
  }, [])

  const handleNewReview = (review) => {
    setReviews((prevReviews) => [review, ...prevReviews])
  }

  return (
    <div className="review-section">
      <ReviewForm onSubmit={handleNewReview} />

      <div className="review-list">
        {reviews.map((review) => (
          <div className="review-card" key={review.id}>
            <h3>{review.productTitle}</h3>
            <p>{review.reviewText}</p>
            <p>Rating: {review.rating}/5</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ReviewList

