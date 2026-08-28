import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Route badalne par browser purani scroll position rakh leta hai — har naye
// page ko upar se shuru karayein (hash links ko chhod kar).
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}
