import { useState } from "react";
import { useNavigate } from "react-router"; // Fixed import to react-router
import { getData } from "../utils/Storage";

export default function AdminPanel() {
  const navigate = useNavigate();
  const data = getData();
  const buses = data?.buses || [];

  // Default to the first bus if available
  const [selectedBusId, setSelectedBusId] = useState(buses[0]?.busId || "");

  const handleViewDetails = () => {
    if (selectedBusId) {
      navigate(`/seats/${selectedBusId}?mode=admin`);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center bg-emerald-500 p-8 min-h-screen relative text-black">
      <div className="absolute top-4 right-4">
        <button
          onClick={() => navigate(-1)}
          className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition"
        >
          Go Back
        </button>
      </div>

      <div className="w-full max-w-md border border-black p-8 bg-gray-50 text-black text-center">
        {/* Header */}
        <div className="inline-block border border-black px-4 py-2 mb-12">
          ADMIN PANEL
        </div>

        {/* Bus Selection */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <label className="font-medium">SELECT BUS</label>
          <select
            value={selectedBusId}
            onChange={(e) => setSelectedBusId(e.target.value)}
            className="border border-black px-4 py-2 w-32 bg-white"
          >
            {buses.map((bus) => (
              <option key={bus.busId} value={bus.busId}>
                {bus.busId}
              </option>
            ))}
          </select>
        </div>

        {/* Action Button */}
        <button
          onClick={handleViewDetails}
          disabled={!selectedBusId}
          className="w-full border border-black py-4 bg-blue-500 text-white hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          SEE DETAILS OF BUS NO. {selectedBusId}
        </button>
      </div>
    </div>
  );
}
