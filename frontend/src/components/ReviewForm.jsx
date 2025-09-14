import { useState } from "react";
import { addReview } from "../services/api.js";

export default function ReviewForm({ movieId, onReviewAdded }) {
  const [review, setReview] = useState({ rating: "", comment: "" });

  const handleChange = (e) => {
    setReview({ ...review, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addReview(movieId, review);
      alert("Review submitted!");
      setReview({ rating: "", comment: "" });
      if (onReviewAdded) onReviewAdded();
    } catch (err) {
      alert("Error adding review: " + err.response?.data?.message || err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "1rem" }}>
      <h4>Leave a Review</h4>
      <input
        type="number"
        name="rating"
        placeholder="Rating (1-5)"
        value={review.rating}
        onChange={handleChange}
        min="1"
        max="5"
      />
      <textarea
        name="comment"
        placeholder="Write your review..."
        value={review.comment}
        onChange={handleChange}
        style={{ display: "block", width: "100%", marginTop: "0.5rem" }}
      />
      <button type="submit" style={{ marginTop: "0.5rem" }}>
        Submit Review
      </button>
    </form>
  );
}
