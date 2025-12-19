const STORAGE_KEY = "busBookingData";

const seatLayout = [
  { id: "A1", row: "A", col: 1 },
  { id: "A2", row: "A", col: 2 },
  { id: "A3", row: "A", col: 3 },

  { id: "B1", row: "B", col: 1 },
  { id: "B2", row: "B", col: 2 },
  { id: "B3", row: "B", col: 3 },

  { id: "C1", row: "C", col: 1 },
  { id: "C2", row: "C", col: 2 },
  { id: "C3", row: "C", col: 3 },

  { id: "D1", row: "D", col: 1 },
  { id: "D2", row: "D", col: 2 },
  { id: "D3", row: "D", col: 3 },

  { id: "E1", row: "E", col: 1 },
  { id: "E2", row: "E", col: 2 },
  { id: "E3", row: "E", col: 3 }
];

const defaultData = {
  buses: [
    {
      busId: "S098",
      seats: {}
    }
  ]
};

export function initStorage() {
  if (!localStorage.getItem(STORAGE_KEY)) {
    defaultData.buses.forEach(bus => {
      seatLayout.forEach(seat => {
        bus.seats[seat.id] = {
          booked: false,
          booking: null,
          position: {
            row: seat.row,
            col: seat.col
          }
        };
      });
    });

    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
  }
}

export function getData() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY));
}

export function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export { seatLayout };
