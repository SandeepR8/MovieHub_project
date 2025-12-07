import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import { searchMovies, getPopularMovies } from "../services/api";

function Home() {
  const [searchQuery, setsearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setloading] = useState(true);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popular = await getPopularMovies();
        setMovies(popular);
      } catch {
        setError("Failed to load movies...");
      } finally {
        setloading(false);
      }
    };
    loadPopularMovies();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setloading(true);
    setError(null);

    try {
      const results = await searchMovies(searchQuery);
      setMovies(results);
    } catch {
      setError("Failed to fetch search results");
    } finally {
      setloading(false);
    }
  };

  return (
    <div className="container">
      <form onSubmit={handleSearch} className="container d-flex gap-2">
        <input
          type="text"
          placeholder="Search .."
          className="form-control"
          value={searchQuery}
          onChange={(e) => setsearchQuery(e.target.value)}
        />
        <button type="submit" className="btn btn-danger">Search</button>
      </form>

      {loading && <p className="text-center mt-3">Loading...</p>}
      {error && <p className="text-danger text-center mt-3">{error}</p>}
      {!loading && !error && movies.length === 0 && (
        <p className="text-center mt-3">No movies found</p>
      )}

      <div className="row">
        {movies.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
    </div>
  );
}

export default Home;
