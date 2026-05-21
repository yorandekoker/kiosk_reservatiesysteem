import { useNavigate } from "react-router";
import { ROUTES } from "../../constants";
import { useReservation } from "../../context/ReservationContext";
import type { Seat, SelectedSeat, VenueRow } from "../../types";
import venuesData from "../../data/venues.json";
import { generateSeats } from "../../data/generateSeats";
import ReturnCard from "../../components/ReturnCard/ReturnCard";
import SeatMap from "../../components/SeatMap/SeatMap";
import SeatPanel from "../../components/SeatPanel/SeatPanel";
import styles from "./Seats.module.css";

interface VenueConfig {
  id: string;
  name: string;
  price: number;
  rows: { row: string; totalSeats: number; aisleAfter: number }[];
}

const Seats = () => {
  const navigate = useNavigate();
  const { state, dispatch } = useReservation();

  if (!state.selectedMovie) {
    navigate(ROUTES.MOVIES);
    return null;
  }

  const movie = state.selectedMovie;
  const venueConfig = (venuesData as VenueConfig[]).find((v) => v.id === movie.venueId);

  const venueRows: VenueRow[] = venueConfig
    ? venueConfig.rows.map((r) => ({
        row: r.row,
        seats: generateSeats(r.row, r.totalSeats, r.aisleAfter, venueConfig.price, venueConfig.id),
      }))
    : [];

  const selectedIds = new Set(state.selectedSeats.map((s) => s.seat.id));

  const handleToggle = (seat: Seat) => {
    const payload: SelectedSeat = { seat, row: seat.row };
    dispatch({ type: "TOGGLE_SEAT", payload });
  };

  const handleReserve = () => {
    navigate(ROUTES.CONFIRM);
  };

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Reserveer Uw Zitplek</h1>
        <p className={styles.pageSub}>Kies uw gewenste zitplek en reserveer uw tickets</p>
        <ReturnCard movie={movie} backTo={ROUTES.MOVIES} />
      </header>

      <main className={styles.mapArea}>
        <SeatMap rows={venueRows} onToggle={handleToggle} selectedIds={selectedIds} />
      </main>

      <SeatPanel
        selectedSeats={state.selectedSeats}
        onClearAll={() => dispatch({ type: "CLEAR_SEATS" })}
        onReserve={handleReserve}
      />
    </div>
  );
};

export default Seats;
