import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "../config/db.js";
import userRoutes from "../routes/userRoutes.js";
import movieRoutes from "../routes/movieRoutes.js";
import reviewRoutes from "../routes/reviewRoutes.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors({
     origin: "http://localhost:5173", // your Vite frontend
     credentials: true, // if you are sending cookies
}));
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/movies", movieRoutes);
app.use("/api/movies", reviewRoutes); // POST /:id/reviews

app.get("/", (req, res) => res.send("API is running"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
