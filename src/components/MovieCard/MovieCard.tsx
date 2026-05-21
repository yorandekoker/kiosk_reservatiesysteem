import { FiCalendar, FiUsers } from "react-icons/fi";
import { useId } from "react";
import type { Movie } from "../../types";
import Button from "../Button/Button";
import styles from "./MovieCard.module.css";

interface MovieCardProps {
  movie: Movie;
  onSelect: (movie: Movie) => void;
  variant?: "default" | "large";
}

// Checkerboard poster placeholder (matching Figma)
const PosterPlaceholder = ({ className }: { className?: string }) => {
  const patternId = `checker-${useId().replace(/:/g, "")}`;

  return (
    <div className={[styles.poster, className].join(" ")} aria-hidden="true">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={patternId} x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <rect width="10" height="10" fill="#d0d0d0" />
            <rect x="10" y="10" width="10" height="10" fill="#d0d0d0" />
            <rect x="10" y="0" width="10" height="10" fill="#c0c0c0" />
            <rect x="0" y="10" width="10" height="10" fill="#c0c0c0" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
};

const MovieCard = ({ movie, onSelect, variant = "default" }: MovieCardProps) => {
  const date = new Date(movie.date);
  const formattedDate = date.toLocaleDateString("nl-BE", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <article className={[styles.card, styles[`card--${variant}`]].join(" ")}>
      <PosterPlaceholder />

      <div className={styles.body}>
        <span className={styles.genre}>{movie.genre}</span>
        <h2 className={styles.title}>{movie.title}</h2>
        <p className={styles.description}>{movie.description}</p>

        <ul className={styles.meta}>
          <li className={styles.metaItem}>
            <FiCalendar aria-hidden="true" />
            <span>{formattedDate}, {movie.time}</span>
          </li>
          <li className={styles.metaItem}>
            <FiUsers aria-hidden="true" />
            <span>Nog {movie.availableSeats}/{movie.totalSeats} beschikbaar</span>
          </li>
        </ul>

        <div className={styles.footer}>
          <span className={styles.price}>Vanaf €{movie.price.toFixed(2)}</span>
          <Button onClick={() => onSelect(movie)}>
            Reserveer →
          </Button>
        </div>
      </div>
    </article>
  );
};

export default MovieCard;
