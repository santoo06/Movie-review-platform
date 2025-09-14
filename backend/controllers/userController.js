import User from "../models/User.js";
import Watchlist from "../models/Watchlist.js";
import Review from "../models/Review.js";
import jwt from "jsonwebtoken";

// Generate JWT token
const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

// Register
export const registerUser = async (req, res) => {
  const { username, email, password } = req.body;
  const userExists = await User.findOne({ email });
  if (userExists) return res.status(400).json({ message: "Email already exists" });

  const user = await User.create({ username, email, password });
  res.status(201).json({ token: generateToken(user._id), _id: user._id, username: user.username });
};

// Login
export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (user && (await user.matchPassword(password))) {
    res.json({ token: generateToken(user._id), _id: user._id, username: user.username });
  } else {
    res.status(401).json({ message: "Invalid email or password" });
  }
};

// Profile + reviews
export const getUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select("-password");
  const reviews = await Review.find({ user: req.user._id }).populate("movie", "title posterUrl");
  res.json({ user, reviews });
};

// Watchlist
export const getWatchlist = async (req, res) => {
  const watchlist = await Watchlist.find({ user: req.params.id }).populate("movie");
  res.json(watchlist.map(w => w.movie));
};

export const addToWatchlist = async (req, res) => {
  const { movieId } = req.body;
  const exists = await Watchlist.findOne({ user: req.params.id, movie: movieId });
  if (exists) return res.status(400).json({ message: "Already in watchlist" });

  const watch = await Watchlist.create({ user: req.params.id, movie: movieId });
  res.json(watch);
};

export const removeFromWatchlist = async (req, res) => {
  await Watchlist.findOneAndDelete({ user: req.params.id, movie: req.params.movieId });
  res.json({ message: "Removed from watchlist" });
};
