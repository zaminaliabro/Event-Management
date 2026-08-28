import useCountdown from "../hooks/useCountdown";

function Unit({ value, label }) {
  return (
    <div className="text-center">
      <div className="bg-raised border border-line rounded-xl px-3 py-2 min-w-14 tabular-nums text-2xl font-display text-cream">
        {String(value).padStart(2, "0")}
      </div>
      <p className="text-[0.65rem] uppercase tracking-[0.15em] text-muted mt-1.5">
        {label}
      </p>
    </div>
  );
}

export default function Countdown({ target }) {
  const { days, hours, minutes, seconds, done } = useCountdown(target);

  if (done) {
    return (
      <p className="text-sm text-muted">This event has already started.</p>
    );
  }

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.15em] text-muted mb-3">
        Starts in
      </p>
      <div className="flex gap-2.5" role="timer" aria-live="off">
        <Unit value={days} label="Days" />
        <Unit value={hours} label="Hrs" />
        <Unit value={minutes} label="Min" />
        <Unit value={seconds} label="Sec" />
      </div>
    </div>
  );
}
