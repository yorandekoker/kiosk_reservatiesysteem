import { useNavigate } from "react-router";
import { FiCalendar, FiUsers } from "react-icons/fi";
import { ROUTES } from "../../constants";
import { useReservation } from "../../context/ReservationContext";
import type { Reservation } from "../../types";
import styles from "./Confirm.module.css";
import Button from "../../components/Button/Button";

const Confirm = () => {
  const navigate = useNavigate();
  const { state, dispatch } = useReservation();

  if (!state.selectedMovie || state.selectedSeats.length === 0) {
    navigate(ROUTES.SEATS);
    return null;
  }

  const movie = state.selectedMovie;
  const seats = state.selectedSeats;
  const total = seats.reduce((sum, s) => sum + s.seat.price, 0);

  const date = new Date(movie.date);
  const formatted = date.toLocaleDateString("nl-BE", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  const handleConfirm = () => {
    const reservation: Reservation = {
      movie,
      seats,
      totalPrice: total,
      reservationId: Math.random().toString(36).substring(2, 10).toUpperCase(),
    };
    dispatch({ type: "CONFIRM_RESERVATION", payload: reservation });
    navigate(ROUTES.PAYMENT);
  };

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Bevestig uw reservatie</h1>
        <p className={styles.pageSub}>Controleer uw gegevens</p>
      </header>

      <main className={styles.main}>
        {/* Movie summary card */}
        <section className={styles.card} aria-label="Filmgegevens">
          <div className={styles.posterThumb}>
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="checker-confirm" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                  <rect width="10" height="10" fill="#d4d4d4" />
                  <rect x="10" y="10" width="10" height="10" fill="#d4d4d4" />
                  <rect x="10" y="0" width="10" height="10" fill="#c4c4c4" />
                  <rect x="0" y="10" width="10" height="10" fill="#c4c4c4" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#checker-confirm)" />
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
            <span className={styles.price}>€{total.toFixed(2)}</span>
          </div>
        </section>

        {/* Seats summary */}
        <section className={styles.card} aria-label="Geselecteerde stoelen">
          <div className={styles.cardInner}>
            <h3 className={styles.cardTitle}>Geselecteerde stoelen</h3>
            <ul className={styles.seatList}>
              {seats.map((s) => (
                <li key={s.seat.id} className={styles.seatItem}>
                  <div>
                    <span className={styles.seatName}>{s.row}, Stoel {s.seat.number}</span>
                    <span className={styles.seatType}>Standaard</span>
                  </div>
                  <span className={styles.seatPrice}>€{s.seat.price.toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className={styles.totalRow}>
              <span>Totaal</span>
              <span className={styles.totalAmount}>€{total.toFixed(2)}</span>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <Button variant="ghost" onClick={() => navigate(ROUTES.SEATS)}>
          ← Terug
        </Button>
        <Button onClick={handleConfirm} fullWidth>
          Bevestig reservering
        </Button>
      </footer>
    </div>
  );
};

export default Confirm;
