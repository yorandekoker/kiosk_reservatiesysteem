import { useState } from "react";
import { useNavigate } from "react-router";
import { FiArrowLeft } from "react-icons/fi";
import { ROUTES } from "../../constants";
import { useReservation } from "../../context/ReservationContext";
import type { Movie } from "../../types";
import moviesData from "../../data/movies.json";
import SearchBar from "../../components/SearchBar/SearchBar";
import FilterBar from "../../components/FilterBar/FilterBar";
import MovieCard from "../../components/MovieCard/MovieCard";
import styles from "./Movies.module.css";

const Movies = () => {
  const navigate = useNavigate();
  const { dispatch } = useReservation();
  const [search, setSearch] = useState("");
  const [activeGenre, setActiveGenre] = useState("");

  const movies = moviesData as Movie[];
  const genres = [...new Set(movies.map((m) => m.genre))];

  const filtered = movies.filter((m) => {
    const matchSearch =
      search === "" ||
      m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.director.toLowerCase().includes(search.toLowerCase());
    const matchGenre = activeGenre === "" || m.genre === activeGenre;
    return matchSearch && matchGenre;
  });

  const handleSelect = (movie: Movie) => {
    dispatch({ type: "SELECT_MOVIE", payload: movie });
    navigate(ROUTES.SEATS);
  };

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <button
          type="button"
          className={styles.backBtn}
          onClick={() => navigate(ROUTES.HOME)}
          aria-label="Ga terug naar start"
        >
          <FiArrowLeft aria-hidden="true" />
          Terug
        </button>
        <h1 className={styles.pageTitle}>Beschikbare Films</h1>
        <p className={styles.pageSub}>Kies uw favoriete film en reserveer uw tickets</p>
      </header>

      <div className={styles.controls}>
        <SearchBar value={search} onChange={setSearch} />
        <FilterBar
          genres={genres}
          activeGenre={activeGenre}
          onGenreChange={setActiveGenre}
        />
      </div>

      <main className={styles.grid}>
        {filtered.length === 0 ? (
          <p className={styles.empty}>Geen films gevonden</p>
        ) : (
          filtered.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onSelect={handleSelect} variant="large" />
          ))
        )}
      </main>
    </div>
  );
};

export default Movies;
