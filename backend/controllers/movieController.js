import Movie from "../models/Movie.js";
import Review from "../models/Review.js";

// Get all movies
export const getMovies = async (req, res) => {
  const movies = await Movie.find();
  res.json(movies);
};

// Get movie by ID + reviews
export const getMovieById = async (req, res) => {
  const movie = await Movie.findById(req.params.id);
  if (!movie) return res.status(404).json({ message: "Movie not found" });

  const reviews = await Review.find({ movie: movie._id }).populate("user", "username");
  res.json({ ...movie.toObject(), reviews });
};

// Add new movie
export const addMovie = async (req, res) => {
  const movie = await Movie.create(req.body);
  res.status(201).json(movie);
};
