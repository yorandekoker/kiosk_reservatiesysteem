export type SeatStatus = "available" | "taken" | "selected" | "aisle";
export type SeatType = "standard" | "premium";

export interface Seat {
  id: string;
  row: string;
  number: number;
  status: SeatStatus;
  type: SeatType;
  price: number;
}

export interface VenueRow {
  row: string;
  seats: Seat[];
}

export interface Venue {
  id: string;
  name: string;
  rows: VenueRow[];
}

export interface Movie {
  id: string;
  title: string;
  director: string;
  description: string;
  genre: string;
  date: string;        // ISO "2026-04-20"
  time: string;        // "18:30"
  venueId: string;
  availableSeats: number;
  totalSeats: number;
  price: number;
}

export interface SelectedSeat {
  seat: Seat;
  row: string;
}

export interface Reservation {
  movie: Movie;
  seats: SelectedSeat[];
  totalPrice: number;
  reservationId: string;
}
