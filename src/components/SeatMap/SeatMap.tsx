import type { Seat, VenueRow } from "../../types";
import styles from "./SeatMap.module.css";

interface SeatMapProps {
  rows: VenueRow[];
  onToggle: (seat: Seat) => void;
  selectedIds: Set<string>;
}

const SeatMap = ({ rows, onToggle, selectedIds }: SeatMapProps) => {
  const getSeatClass = (seat: Seat): string => {
    if (seat.status === "aisle") return styles["seat--aisle"];
    if (selectedIds.has(seat.id)) return styles["seat--selected"];
    if (seat.status === "taken") return styles["seat--taken"];
    return styles["seat--available"];
  };

  return (
    <div className={styles.seatmap}>
      <div className={styles.screen}>
        <span>Scherm</span>
      </div>

      <div className={styles.rows}>
        {rows.map((row) => (
          <div key={row.row} className={styles.row}>
            <span className={styles.rowLabel}>{row.row}</span>
            <div className={styles.seats} role="group" aria-label={`Rij ${row.row}`}>
              {row.seats.map((seat) => {
                if (seat.status === "aisle") {
                  return <div key={seat.id} className={styles["seat--aisle"]} aria-hidden="true" />;
                }
                const isSelected = selectedIds.has(seat.id);
                const isTaken = seat.status === "taken";
                return (
                  <button
                    key={seat.id}
                    className={[styles.seat, getSeatClass(seat)].join(" ")}
                    onClick={() => !isTaken && onToggle(seat)}
                    disabled={isTaken}
                    aria-label={`Rij ${seat.row} stoel ${seat.number}`}
                    aria-pressed={isSelected}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <div className={[styles.legendDot, styles["legendDot--available"]].join(" ")} />
          <span>Beschikbaar</span>
        </div>
        <div className={styles.legendItem}>
          <div className={[styles.legendDot, styles["legendDot--selected"]].join(" ")} />
          <span>Geselecteerd</span>
        </div>
        <div className={styles.legendItem}>
          <div className={[styles.legendDot, styles["legendDot--taken"]].join(" ")} />
          <span>Bezet</span>
        </div>
      </div>
    </div>
  );
};

export default SeatMap;
