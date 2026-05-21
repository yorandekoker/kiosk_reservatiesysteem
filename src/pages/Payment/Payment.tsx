import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { FiCalendar, FiUsers } from "react-icons/fi";
import { ROUTES } from "../../constants";
import { useReservation } from "../../context/ReservationContext";
import Spinner from "../../components/Spinner/Spinner";
import styles from "./Payment.module.css";

const STEPS = [
  "Verbinding beveiligd...",
  "Betaling verwerken...",
  "Reservatie aanmaken...",
  "Bijna klaar...",
];

const Payment = () => {
  const navigate = useNavigate();
  const { state } = useReservation();
  const [stepIndex, setStepIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!state.reservation) {
      navigate(ROUTES.CONFIRM);
      return;
    }

    const interval = setInterval(() => {
      setStepIndex((prev) => {
        if (prev < STEPS.length - 1) return prev + 1;
        clearInterval(interval);
        setDone(true);
        setTimeout(() => navigate(ROUTES.SUCCESS), 700);
        return prev;
      });
    }, 900);

    return () => clearInterval(interval);
  }, []);

  if (!state.reservation) return null;

  const { movie, totalPrice } = state.reservation;
  const date = new Date(movie.date);
  const formatted = date.toLocaleDateString("nl-BE", {
    weekday: "short", day: "numeric", month: "short", year: "numeric",
  });

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Uw bestelling wordt verwerkt</h1>
        <p className={styles.pageSub}>Dit kan enkele momenten duren, even geduld...</p>
      </header>

      <main className={styles.main}>
        {/* Movie card (same style as order screen in Figma) */}
        <section className={styles.movieCard}>
          <div className={styles.posterThumb}>
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="checker-pay" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                  <rect width="10" height="10" fill="#d4d4d4" />
                  <rect x="10" y="10" width="10" height="10" fill="#d4d4d4" />
                  <rect x="10" y="0" width="10" height="10" fill="#c4c4c4" />
                  <rect x="0" y="10" width="10" height="10" fill="#c4c4c4" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#checker-pay)" />
            </svg>
          </div>
          <div className={styles.movieInfo}>
            <span className={styles.genre}>{movie.genre}</span>
            <h2 className={styles.movieTitle}>{movie.title}</h2>
            <p className={styles.director}>{movie.director}</p>
            <div className={styles.meta}>
              <span className={styles.metaItem}><FiCalendar aria-hidden="true" /> {formatted}, {movie.time}</span>
              <span className={styles.metaItem}><FiUsers aria-hidden="true" /> Nog {movie.availableSeats}/{movie.totalSeats} beschikbaar</span>
            </div>
            <span className={styles.price}>€{totalPrice.toFixed(2)}</span>
          </div>
        </section>

        {/* Spinner section */}
        <div className={`${styles.spinnerWrap} ${done ? styles.done : ""}`}>
          {done ? (
            <div className={styles.checkmark} aria-label="Betaling geslaagd">✓</div>
          ) : (
            <Spinner />
          )}
          <p className={styles.stepText}>{STEPS[stepIndex]}</p>
        </div>
      </main>

      {/* Back/home footer matching Figma order screen */}
      <footer className={styles.footer}>
        <button className={styles.backBtn} onClick={() => navigate(ROUTES.CONFIRM)}>
          ← Terug
        </button>
        <div className={styles.homeHint}>
          <strong>home</strong>
          <span>Klik hier om terug naar de homepagina te gaan</span>
        </div>
      </footer>
    </div>
  );
};

export default Payment;
