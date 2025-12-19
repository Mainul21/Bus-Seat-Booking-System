export default function Seat({ seatId, booked, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`
        w-12 h-12
        flex items-center justify-center
        border rounded-md font-semibold
        cursor-pointer select-none
        transition
        text-black
        ${booked ? "bg-gray-400 cursor-not-allowed" : "bg-white hover:bg-green-100"}
      `}
    >
      {seatId}
    </div>
  );
}
