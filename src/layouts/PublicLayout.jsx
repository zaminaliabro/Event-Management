import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Public site ka shell. Admin ka apna shell hai (sidebar), is liye dono
// alag layouts hain — navbar/footer dashboard par nahi aate.
export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-ink text-cream">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:top-3 focus:left-3 focus:px-4 focus:py-2 focus:rounded-full focus:bg-accent focus:text-ink focus:text-sm"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main" className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
