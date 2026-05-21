import type { Seat, SeatStatus } from "../types";

// Seeded pseudo-random for consistent "taken" seats
function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export function generateSeats(
  row: string,
  totalSeats: number,
  aisleAfter: number,
  price: number,
  venueId: string
): Seat[] {
  const seats: Seat[] = [];
  let seatNumber = 1;

  for (let i = 1; i <= totalSeats + 1; i++) {
    // Insert aisle gap
    if (i === aisleAfter + 1) {
      seats.push({
        id: `${venueId}-${row}-aisle`,
        row,
        number: 0,
        status: "aisle",
        type: "standard",
        price: 0,
      });
      continue;
    }

    const seed = row.charCodeAt(row.length - 1) * 100 + seatNumber;
    const rand = seededRandom(seed);
    const status: SeatStatus = rand < 0.4 ? "taken" : "available";

    seats.push({
      id: `${venueId}-${row}-${seatNumber}`,
      row,
      number: seatNumber,
      status,
      type: "standard",
      price,
    });
    seatNumber++;
  }

  return seats;
}
