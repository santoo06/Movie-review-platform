import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "1rem",
        margin: "0.5rem",
        width: "200px",
        textAlign: "center",
      }}
    >
      <img
        src={movie.posterUrl || "https://via.placeholder.com/150"}
        alt={movie.title}
        style={{ width: "100%", borderRadius: "6px" }}
      />
      <h3>{movie.title}</h3>
      <p>{movie.releaseYear}</p>
      <Link to={`/movies/${movie._id}`}>View Details</Link>
    </div>
  );
}
