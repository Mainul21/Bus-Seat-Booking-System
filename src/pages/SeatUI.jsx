import { useNavigate, useParams, useSearchParams } from "react-router";
import Seat from "../components/Seat";
import { getData, initStorage } from "../utils/Storage";
import Swal from 'sweetalert2';

export default function SeatUI() {
  const navigate = useNavigate();
  const { busId } = useParams();
  const [searchParams] = useSearchParams();
  const isAdmin = searchParams.get("mode") === "admin";

  initStorage();

  const data = getData();
  // Use busId from params if available, otherwise default to first bus (for root route)
  const currentBusId = busId || data.buses[0]?.busId;
  const bus = data.buses.find(b => b.busId === currentBusId) || data.buses[0];

  const col1 = ["A1", "B1", "C1", "D1", "E1"];
  const col2 = ["A2", "B2", "C2", "D2", "E2"];
  const col3 = ["A3", "B3", "C3", "D3", "E3"];

  const handleSeatClick = (seatId) => {
    const seat = bus.seats[seatId];

    if (isAdmin) {
      // Admin Mode: Read-only details
      if (seat.booked && seat.booking) {
        Swal.fire({
          title: 'Booking Details',
          html: `
            <div class="text-left">
              <p><strong>Booked by:</strong> ${seat.booking.name}</p>
              <p><strong>Destination:</strong> ${seat.booking.destination}</p>
              <p><strong>Time:</strong> ${seat.booking.time}</p>
            </div>
          `,
          icon: 'info',
          confirmButtonText: 'Close'
        });
      } else {
        Swal.fire({
          title: 'Empty Seat',
          text: 'This seat is available.',
          icon: 'info',
          confirmButtonText: 'OK'
        });
      }
      return;
    }

    // User Mode: Booking flow
    if (seat.booked) {
      Swal.fire({
        title: 'Seat Booked',
        text: 'This seat is already booked.',
        icon: 'warning',
        confirmButtonText: 'OK'
      });
      return;
    }
    navigate(`/book/${bus.busId}/${seatId}`);
  };

  return (
    <div className="w-full min-h-screen bg-emerald-400 flex flex-col items-center justify-center relative text-black">
      {/* Navigation Buttons */}
      <div className="absolute top-4 right-4 flex gap-2">
        <button
          onClick={() => navigate(-1)}
          className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition"
        >
          Go Back
        </button>
        <button
          onClick={() => navigate("/admin")}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Admin Panel
        </button>
      </div>

      <div className="p-8 border max-h-fit mx-auto max-w-md rounded-lg shadow-lg bg-white">

        <div className="flex gap-16 flex-col">
          {/* Driver */}
          <div className="flex items-start justify-end">
            <div className="w-20 h-20 rounded-full border-2 flex items-center justify-center font-medium">
              Driver
            </div>
          </div>
          {/* Seats */}
          <div className="flex gap-10">
            {[col1, col2, col3].map((col, idx) => (
              <div key={idx} className="flex flex-col gap-4">
                {col.map((seatId) => (
                  <Seat
                    key={seatId}
                    seatId={seatId}
                    booked={bus.seats[seatId].booked}
                    onClick={() => handleSeatClick(seatId)}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-8 space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-white border"></div>
            <span>Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-400"></div>
            <span>Booked</span>
          </div>
          <h2 className="text-xl text-center font-bold mb-6">Bus No: {bus.busId}</h2>
        </div>
      </div>
    </div>
  );
}
