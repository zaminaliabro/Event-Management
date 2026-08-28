import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import PublicLayout from "./layouts/PublicLayout";
import Home from "./pages/Home";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import Categories from "./pages/Categories";
import Booking from "./pages/Booking";
import Confirmation from "./pages/Confirmation";
import MyBookings from "./pages/MyBookings";
import NotFound from "./pages/NotFound";
import AdminLayout from "./admin/AdminLayout";
import RequireAuth from "./admin/RequireAuth";
import AdminLogin from "./admin/pages/AdminLogin";
import Overview from "./admin/pages/Overview";
import AdminEvents from "./admin/pages/AdminEvents";
import AdminBookings from "./admin/pages/AdminBookings";

export default function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        {/* Public site — navbar + footer */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:slug" element={<EventDetails />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/book" element={<Booking />} />
          <Route path="/confirmation/:ref" element={<Confirmation />} />
          <Route path="/bookings" element={<MyBookings />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Admin login — protected shell se bahar */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Dashboard — apna sidebar shell, login ke peeche */}
        <Route
          path="/admin"
          element={
            <RequireAuth>
              <AdminLayout />
            </RequireAuth>
          }
        >
          <Route index element={<Overview />} />
          <Route path="events" element={<AdminEvents />} />
          <Route path="bookings" element={<AdminBookings />} />
        </Route>
      </Routes>
    </>
  );
}
