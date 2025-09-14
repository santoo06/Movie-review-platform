import axios from "axios";

const API_KEY = "e1d2df98"; // your OMDb API key
const API = axios.create({
  baseURL: "https://www.omdbapi.com/",
});

// Search movies by keyword (returns multiple movies)
export const searchMovies = (query) =>
  API.get("/", {
    params: {
      s: query,
      apikey: API_KEY,
    },
  });

// Fetch detailed info for a single movie by IMDb ID
export const fetchMovie = (id) =>
  API.get("/", {
    params: {
      i: id,
      apikey: API_KEY,
    },
  });
