import Review from "../models/Review.js";
import Movie from "../models/Movie.js";

export const addReview = async (req, res) => {
  const { rating, comment } = req.body;
  const movieId = req.params.id;

  const review = await Review.create({
    user: req.user._id,
    movie: movieId,
    rating,
    comment
  });

  // Update movie average rating
  const reviews = await Review.find({ movie: movieId });
  const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  await Movie.findByIdAndUpdate(movieId, { averageRating: avg });

  res.status(201).json(review);
};
