import { LuFilter } from "react-icons/lu";
import styles from "./FilterBar.module.css";

interface FilterBarProps {
  genres: string[];
  activeGenre: string;
  onGenreChange: (genre: string) => void;
}

const FilterBar = ({ genres, activeGenre, onGenreChange }: FilterBarProps) => {
  return (
    <div className={styles.filterbar}>
      <button
        className={[styles.filterIcon, activeGenre === "" ? styles.active : ""].join(" ")}
        onClick={() => onGenreChange("")}
        aria-label="Alle genres"
      >
        <LuFilter />
      </button>
      <nav className={styles.chips} aria-label="Genre filter">
        {genres.map((genre) => (
          <button
            key={genre}
            className={[styles.chip, activeGenre === genre ? styles.chipActive : ""].join(" ")}
            onClick={() => onGenreChange(activeGenre === genre ? "" : genre)}
          >
            {genre}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default FilterBar;
