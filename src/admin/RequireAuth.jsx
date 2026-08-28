import { Navigate, useLocation } from "react-router-dom";
import { isAuthed } from "./auth";

// Login na hone par login page par bhej dete hain, aur jis page par jaana tha
// wo `state.from` me rakh lete hain taake login ke baad wahin wapas aa sakein.
export default function RequireAuth({ children }) {
  const location = useLocation();

  if (!isAuthed()) {
    return (
      <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
    );
  }

  return children;
}
