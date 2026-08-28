// Column chart — waqt ke saath ginti (agle 6 mahine ka schedule).
// Ek series, is liye ek rang aur koi legend nahi.

// Sabse lambi column plot ki 82% height leti hai — baaki jagah cap ke upar
// wale value label ke liye, taake label kabhi plot se bahar na nikle.
const MAX_BAR = 82;

export default function ColumnChart({ rows, caption }) {
  const max = Math.max(...rows.map((r) => r.value), 1);

  return (
    <div>
      <div className="flex items-end gap-3 h-44">
        {rows.map((row, i) => {
          // Tooltip absolute hai, is liye opacity-0 par bhi scroll width me
          // ginta hai. Pehle/aakhri column par usay andar ki taraf clamp
          // karte hain warna mobile par page horizontally scroll karne lagta.
          const align =
            i === 0
              ? "left-0"
              : i === rows.length - 1
                ? "right-0"
                : "left-1/2 -translate-x-1/2";

          return (
            <div
              key={row.key}
              className="group relative flex-1 h-full flex flex-col justify-end items-center"
            >
              {/* Value column ke cap par baithti hai, upar ki row me nahi */}
              <span className="text-sm text-cream tabular-nums mb-1.5">
                {row.value}
              </span>

              {row.value === 0 ? (
                // Khali mahina — baseline par sirf ek halka nishaan, bar nahi
                <div className="w-full max-w-6 h-0.5 bg-track rounded-full" />
              ) : (
                <div
                  className="w-full max-w-6 bg-accent rounded-t-[4px] transition-[height] duration-500 ease-out group-hover:opacity-85"
                  style={{ height: `${(row.value / max) * MAX_BAR}%` }}
                />
              )}

              {row.hint && (
                <div
                  className={`pointer-events-none absolute bottom-full mb-1 z-10 opacity-0 group-hover:opacity-100 transition-opacity ${align}`}
                >
                  <span className="inline-block px-2.5 py-1.5 rounded-lg bg-raised border border-line text-xs text-soft whitespace-nowrap shadow-lift">
                    {row.hint}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Baseline — hairline, solid, recessive */}
      <div className="h-px bg-line mt-2" />

      <div className="flex gap-3 mt-2">
        {rows.map((row) => (
          <span key={row.key} className="flex-1 text-center text-xs text-muted">
            {row.label}
          </span>
        ))}
      </div>

      {caption && <p className="text-xs text-faint mt-5">{caption}</p>}
    </div>
  );
}
