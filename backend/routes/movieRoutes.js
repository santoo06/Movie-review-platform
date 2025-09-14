import express from "express";
import { getMovies, getMovieById, addMovie } from "../controllers/movieController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getMovies);
router.get("/:id", getMovieById);
router.post("/", protect, addMovie); // Admin only (for now, any authenticated user)

export default router;
