import { useNavigate } from "react-router";
import { QRCodeSVG } from "qrcode.react";
import { ROUTES } from "../../constants";
import { useReservation } from "../../context/ReservationContext";
import Button from "../../components/Button/Button";
import styles from "./Success.module.css";

const Success = () => {
  const navigate = useNavigate();
  const { state, dispatch } = useReservation();

  if (!state.reservation) {
    navigate(ROUTES.MOVIES);
    return null;
  }

  const { movie, seats, totalPrice, reservationId } = state.reservation;
  const qrValue = JSON.stringify({ id: reservationId, movie: movie.id, seats: seats.map((s) => s.seat.id) });

  const date = new Date(movie.date);
  const formatted = date.toLocaleDateString("nl-BE", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  const handleNewReservation = () => {
    dispatch({ type: "RESET" });
    navigate(ROUTES.MOVIES);
  };

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div className={styles.checkIcon} aria-hidden="true">✓</div>
        <div>
          <h1 className={styles.pageTitle}>Reservatie bevestigd!</h1>
          <p className={styles.pageSub}>Uw tickets zijn klaar · #{reservationId}</p>
        </div>
      </header>

      <main className={styles.main}>
        {/* Ticket */}
        <article className={styles.ticket} aria-label="Uw ticket">
          <div className={styles.ticketHeader}>
            <span className={styles.cinemaName}>CINEGRAAF</span>
            <span className={styles.genre}>{movie.genre}</span>
          </div>

          <div className={styles.ticketBody}>
            <h2 className={styles.movieTitle}>{movie.title}</h2>
            <p className={styles.director}>{movie.director}</p>

            <dl className={styles.details}>
              <div className={styles.detailRow}>
                <dt>Datum</dt>
                <dd>{formatted}</dd>
              </div>
              <div className={styles.detailRow}>
                <dt>Aanvang</dt>
                <dd>{movie.time}</dd>
              </div>
              <div className={styles.detailRow}>
                <dt>Stoelen</dt>
                <dd>{seats.map((s) => `${s.row.replace("Rij ", "R")}S${s.seat.number}`).join(", ")}</dd>
              </div>
              <div className={styles.detailRow}>
                <dt>Totaal</dt>
                <dd className={styles.totalPrice}>€{totalPrice.toFixed(2)}</dd>
              </div>
            </dl>
          </div>

          {/* Tear line */}
          <div className={styles.tearLine} aria-hidden="true">
            <div className={styles.notchLeft} />
            <div className={styles.dashes} />
            <div className={styles.notchRight} />
          </div>

          <div className={styles.ticketFooter}>
            <QRCodeSVG
              value={qrValue}
              size={90}
              bgColor="transparent"
              fgColor="#212529"
              level="M"
            />
            <p className={styles.qrHint}>Scan bij ingang</p>
          </div>
        </article>
      </main>

      <footer className={styles.footer}>
        <Button onClick={handleNewReservation} fullWidth>
          Nieuwe reservering maken
        </Button>
      </footer>
    </div>
  );
};

export default Success;
