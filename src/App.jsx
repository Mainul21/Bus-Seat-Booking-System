import { BrowserRouter, Routes, Route } from "react-router";
import SeatUI from "./pages/SeatUI";
import AdminPanel from "./pages/AdminPanel";
import BookingForm from "./pages/BookingForm";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SeatUI />} />
        <Route path="/seats/:busId" element={<SeatUI />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/book/:busId/:seatId" element={<BookingForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
