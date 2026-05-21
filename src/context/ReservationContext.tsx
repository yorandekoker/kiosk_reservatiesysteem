import { createContext, useContext, useReducer } from "react";
import type { ReactNode } from "react";
import type { Movie, SelectedSeat, Reservation } from "../types";

// ── State ────────────────────────────────────────────────
interface ReservationState {
  selectedMovie: Movie | null;
  selectedSeats: SelectedSeat[];
  reservation: Reservation | null;
}

const initialState: ReservationState = {
  selectedMovie: null,
  selectedSeats: [],
  reservation: null,
};

// ── Actions ──────────────────────────────────────────────
type ReservationAction =
  | { type: "SELECT_MOVIE"; payload: Movie }
  | { type: "TOGGLE_SEAT"; payload: SelectedSeat }
  | { type: "CLEAR_SEATS" }
  | { type: "CONFIRM_RESERVATION"; payload: Reservation }
  | { type: "RESET" };

// ── Reducer ──────────────────────────────────────────────
function reservationReducer(
  state: ReservationState,
  action: ReservationAction
): ReservationState {
  switch (action.type) {
    case "SELECT_MOVIE":
      return { ...state, selectedMovie: action.payload, selectedSeats: [] };

    case "TOGGLE_SEAT": {
      const exists = state.selectedSeats.find(
        (s) => s.seat.id === action.payload.seat.id
      );
      return {
        ...state,
        selectedSeats: exists
          ? state.selectedSeats.filter((s) => s.seat.id !== action.payload.seat.id)
          : [...state.selectedSeats, action.payload],
      };
    }

    case "CLEAR_SEATS":
      return { ...state, selectedSeats: [] };

    case "CONFIRM_RESERVATION":
      return { ...state, reservation: action.payload };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

// ── Context ──────────────────────────────────────────────
interface ReservationContextValue {
  state: ReservationState;
  dispatch: React.Dispatch<ReservationAction>;
}

const ReservationContext = createContext<ReservationContextValue | null>(null);

export function ReservationProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reservationReducer, initialState);
  return (
    <ReservationContext.Provider value={{ state, dispatch }}>
      {children}
    </ReservationContext.Provider>
  );
}

export function useReservation(): ReservationContextValue {
  const ctx = useContext(ReservationContext);
  if (!ctx) throw new Error("useReservation must be used within ReservationProvider");
  return ctx;
}
