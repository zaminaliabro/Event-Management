// Horizontal bar chart — ek hi measure, kai categories par.
//
// Ek hi series hai, is liye ek hi rang (accent) — har bar ka alag rang bar ki
// lambai ko dobara encode karta aur categorical checks fail karta. Legend bhi
// nahi chahiye: ek series ka naam title hi bata deta hai.
export default function BarList({ rows, formatValue, caption }) {
  const max = Math.max(...rows.map((r) => r.value), 1);

  return (
    <div>
      <ul className="space-y-4">
        {rows.map((row) => {
          const pct = (row.value / max) * 100;
          return (
            <li key={row.id} className="group relative">
              <div className="flex items-baseline justify-between gap-4 mb-1.5">
                <span className="text-sm text-soft truncate">{row.label}</span>
                {/* Value bar ke tip par — text token pehnta hai, data rang nahi */}
                <span className="text-sm text-cream tabular-nums shrink-0">
                  {formatValue(row.value)}
                </span>
              </div>

              <div className="h-2.5 w-full">
                {/* Zero ka bar nahi bante — chhota stub bhi value ko bada
                    dikhata hai. Non-zero ko 3px minimum milta hai taake
                    bilkul chhoti values bhi nazar aayen. */}
                {row.value > 0 && (
                  <div
                    className="h-full bg-accent rounded-r-[4px] transition-[width] duration-500 ease-out group-hover:opacity-85"
                    style={{ width: `${pct}%`, minWidth: "3px" }}
                  />
                )}
              </div>

              {/* Hover par tafseel — direct label sirf total dikhata hai */}
              {row.hint && (
                <div className="pointer-events-none absolute left-0 -top-1 -translate-y-full z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="inline-block px-2.5 py-1.5 rounded-lg bg-raised border border-line text-xs text-soft whitespace-nowrap shadow-lift">
                    {row.hint}
                  </span>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {caption && <p className="text-xs text-faint mt-5">{caption}</p>}
    </div>
  );
}
