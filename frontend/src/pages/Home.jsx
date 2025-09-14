import React, { useEffect, useState } from "react";
import { searchMovies } from "../services/api";

function Home() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("Avengers"); // default search
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await searchMovies(query);
        setMovies(res.data.Search || []);
      } catch (err) {
        console.error("Error fetching movies:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [query]);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-6">🎬 Movie Explorer</h1>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="p-2 rounded bg-gray-800 text-white mb-6 w-full"
      />

      {/* Loading */}
      {loading && <p>Loading...</p>}

      {/* Movies List */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <div
            key={movie.imdbID}
            className="bg-gray-800 rounded-lg shadow-md overflow-hidden"
          >
            <img
              src={movie.Poster}
              alt={movie.Title}
              className="w-full h-64 object-cover"
            />
            <div className="p-3">
              <h2 className="text-lg font-bold">{movie.Title}</h2>
              <p className="text-sm text-gray-400">{movie.Year}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
