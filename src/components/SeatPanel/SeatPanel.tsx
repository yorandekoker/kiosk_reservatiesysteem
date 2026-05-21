import { FiTrash2 } from "react-icons/fi";
import type { SelectedSeat } from "../../types";
import Button from "../Button/Button";
import styles from "./SeatPanel.module.css";

interface SeatPanelProps {
  selectedSeats: SelectedSeat[];
  onClearAll: () => void;
  onReserve: () => void;
}

const SeatPanel = ({ selectedSeats, onClearAll, onReserve }: SeatPanelProps) => {
  const total = selectedSeats.reduce((sum, s) => sum + s.seat.price, 0);

  return (
    <aside className={styles.panel}>
      <h2 className={styles.heading}>Uw selectie</h2>

      {selectedSeats.length === 0 ? (
        <p className={styles.empty}>Selecteer een stoel om te beginnen</p>
      ) : (
        <ul className={styles.list}>
          {selectedSeats.map((s) => (
            <li key={s.seat.id} className={styles.item}>
              <div className={styles.itemInfo}>
                <span className={styles.itemName}>{s.row}, Stoel {s.seat.number}</span>
                <span className={styles.itemType}>Standaard</span>
              </div>
              <span className={styles.itemPrice}>€{s.seat.price.toFixed(2)}</span>
            </li>
          ))}
        </ul>
      )}

      {selectedSeats.length > 0 && (
        <button className={styles.clearBtn} onClick={onClearAll}>
          <FiTrash2 aria-hidden="true" />
          Wis selectie
        </button>
      )}

      <div className={styles.total}>
        <span className={styles.totalLabel}>Totaal</span>
        <span className={styles.totalAmount}>€{total.toFixed(2)}</span>
      </div>

      <Button onClick={onReserve} disabled={selectedSeats.length === 0} fullWidth>
        Reserveer →
      </Button>
    </aside>
  );
};

export default SeatPanel;
