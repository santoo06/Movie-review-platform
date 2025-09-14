import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchMovie, addReview, addToWatchlist } from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function MovieDetails() {
  const { id } = useParams();
  const { token, user } = useAuth();
  const [movie, setMovie] = useState(null);
  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState(5);

  useEffect(() => {
    const getMovie = async () => {
      try {
        const res = await fetchMovie(id);
        setMovie(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    getMovie();
  }, [id]);

  const handleAddReview = async () => {
    try {
      await addReview(id, { rating, reviewText }, token);
      alert("Review added!");
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddWatchlist = async () => {
    try {
      await addToWatchlist(user._id, id, token);
      alert("Added to watchlist!");
    } catch (err) {
      console.error(err);
    }
  };

  if (!movie) return <p>Loading...</p>;

  return (
    <div>
      <h1>{movie.title}</h1>
      <p>{movie.synopsis}</p>
      <p>Genre: {movie.genre}</p>
      <p>Rating: {movie.averageRating}</p>

      <button onClick={handleAddWatchlist}>Add to Watchlist</button>

      <div>
        <h3>Add Review</h3>
        <textarea value={reviewText} onChange={(e) => setReviewText(e.target.value)} />
        <input type="number" min="1" max="5" value={rating} onChange={(e) => setRating(e.target.value)} />
        <button onClick={handleAddReview}>Submit Review</button>
      </div>
    </div>
  );
}
