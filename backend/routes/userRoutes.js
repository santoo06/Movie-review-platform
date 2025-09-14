import express from "express";
import {
  registerUser,
  loginUser,
  getUserProfile,
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist
} from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/:id", protect, getUserProfile);
router.get("/:id/watchlist", protect, getWatchlist);
router.post("/:id/watchlist", protect, addToWatchlist);
router.delete("/:id/watchlist/:movieId", protect, removeFromWatchlist);

export default router;
