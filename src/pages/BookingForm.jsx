import { useState, useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router";
import Swal from 'sweetalert2';
import { getData, saveData } from "../utils/Storage";

export default function BookingForm() {
  const { busId, seatId } = useParams();
  const navigate = useNavigate();

  const bus = useMemo(() => {
    const data = getData();
    return data?.buses?.find(b => b.busId === busId);
  }, [busId]);

  const [name, setName] = useState("JOHN DOE"); // Default name as in mockup
  const [destination, setDestination] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    // If bus or seat not found, navigate home
    if (!bus || !bus.seats?.[seatId]) {
      navigate("/");
    }
  }, [bus, seatId, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !destination || !time) {
      alert("Please fill all fields");
      return;
    }

    const data = getData();
    const busIndex = data.buses.findIndex(b => b.busId === busId);
    // Update the seat booking
    data.buses[busIndex].seats[seatId] = {
      ...data.buses[busIndex].seats[seatId],
      booked: true,
      booking: { name, destination, time },
    };

    saveData(data);

    Swal.fire({
      title: 'Success!',
      text: `Seat ${seatId} booked successfully!`,
      icon: 'success',
      confirmButtonText: 'OK'
    }).then(() => {
      navigate("/");
    });
  };

  // Show loading until bus data is ready
  if (!bus) return <div className="text-center p-8">Loading...</div>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-emerald-500 relative text-black">
      <div className="absolute top-4 right-4">
        <button
          onClick={() => navigate(-1)}
          className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition"
        >
          Go Back
        </button>
      </div>
      <div className="p-8 max-w-sm w-full mx-auto bg-gray-50 text-black rounded-lg shadow-md border border-gray-300">
        <h2 className="text-center text-xl font-bold mb-6">SEAT BOOKING FORM</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div className="flex flex-col">
            <label className="mb-1 font-medium">NAME:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded px-3 py-2 text-center"
            />
          </div>

          {/* Bus No */}
          <div className="flex flex-col">
            <label className="mb-1 font-medium">BUS NO:</label>
            <input
              type="text"
              value={bus.busId}
              disabled
              className="w-full border rounded px-3 py-2 text-center bg-gray-100"
            />
          </div>

          {/* Seat No */}
          <div className="flex flex-col">
            <label className="mb-1 font-medium">SEAT NO:</label>
            <input
              type="text"
              value={seatId}
              disabled
              className="w-full border rounded px-3 py-2 text-center bg-gray-100"
            />
          </div>

          {/* Destination */}
          <div className="flex flex-col">
            <label className="mb-1 font-medium">SELECT DESTINATION:</label>
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full border rounded px-3 py-2 text-center"
            >
              <option value="">Select destination</option>
              <option value="MIRPUR 11">MIRPUR 11</option>
              <option value="Basundhara">Basundhara</option>
              <option value="Uttara">Uttara</option>
            </select>
          </div>

          {/* Time */}
          <div className="flex flex-col">
            <label className="mb-1 font-medium">SELECT TIME:</label>
            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full border rounded px-3 py-2 text-center"
            >
              <option value="">Select time</option>
              <option value="08:00 AM">08:00 AM</option>
              <option value="01:00 PM">01:00 PM</option>
              <option value="06:00 PM">06:00 PM</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full mt-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            BOOK SEAT
          </button>
        </form>
      </div>
    </div>
  );
}
