import { useEffect, useState } from "react";

function remaining(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: false,
  };
}

// Live countdown to an event's start time.
export default function useCountdown(targetIso) {
  const [time, setTime] = useState(() => remaining(targetIso));
  const [target, setTarget] = useState(targetIso);

  // Target badle to render ke dauraan hi adjust kar lein — effect me setState
  // karne se ek extra render lagta hai.
  if (target !== targetIso) {
    setTarget(targetIso);
    setTime(remaining(targetIso));
  }

  useEffect(() => {
    if (remaining(targetIso).done) return;

    const id = setInterval(() => {
      const next = remaining(targetIso);
      setTime(next);
      if (next.done) clearInterval(id);
    }, 1000);

    return () => clearInterval(id);
  }, [targetIso]);

  return time;
}
