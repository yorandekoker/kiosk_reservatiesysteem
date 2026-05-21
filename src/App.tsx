import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { ReservationProvider } from "./context/ReservationContext";
import { ROUTES } from "./constants";
import KioskLayout from "./layouts/KioskLayout/KioskLayout";
import Home from "./pages/Home/Home";
import Movies from "./pages/Movies/Movies";
import Seats from "./pages/Seats/Seats";
import Confirm from "./pages/Confirm/Confirm";
import Payment from "./pages/Payment/Payment";
import Success from "./pages/Success/Success";
import "./index.css";

function App() {
  return (
    <ReservationProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<KioskLayout />}>
            <Route path={ROUTES.HOME}    element={<Home />} />
            <Route path={ROUTES.MOVIES}  element={<Movies />} />
            <Route path={ROUTES.SEATS}   element={<Seats />} />
            <Route path={ROUTES.CONFIRM} element={<Confirm />} />
            <Route path={ROUTES.PAYMENT} element={<Payment />} />
            <Route path={ROUTES.SUCCESS} element={<Success />} />
            <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ReservationProvider>
  );
}

export default App;
