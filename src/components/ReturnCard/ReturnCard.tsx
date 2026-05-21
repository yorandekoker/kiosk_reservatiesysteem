import { FiArrowLeft } from "react-icons/fi";
import { useNavigate } from "react-router";
import type { Movie } from "../../types";
import styles from "./ReturnCard.module.css";

interface ReturnCardProps {
  movie: Movie;
  backTo: string;
}

const ReturnCard = ({ movie, backTo }: ReturnCardProps) => {
  const navigate = useNavigate();
  const date = new Date(movie.date);
  const formatted = date.toLocaleDateString("nl-BE", {
    weekday: "long", day: "numeric", month: "short", year: "numeric",
  });

  return (
    <div className={styles.returnCard}>
      <button className={styles.backBtn} onClick={() => navigate(backTo)} aria-label="Ga terug">
        <FiArrowLeft />
        Terug
      </button>
      <div className={styles.info}>
        <span className={styles.title}>{movie.title}</span>
        <span className={styles.datetime}>{formatted}, {movie.time}</span>
      </div>
    </div>
  );
};

export default ReturnCard;
