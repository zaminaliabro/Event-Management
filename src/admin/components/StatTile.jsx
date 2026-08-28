// Stat tile — jab jawab ek number hai, chart nahi.
// Value sans (font-display serif nahi) aur proportional figures me: bade
// numbers par tabular-nums dheela lagta hai.
export default function StatTile({ label, value, sub, Icon, hero = false }) {
  return (
    <div
      className={`bg-surface border border-line rounded-2xl p-5 shadow-card ${
        hero ? "sm:col-span-2" : ""
      }`}
    >
      <div className="flex items-center gap-2 mb-3">
        {Icon && <Icon size={15} className="text-muted shrink-0" />}
        <p className="text-xs uppercase tracking-[0.14em] text-muted">{label}</p>
      </div>

      <p
        className={`font-semibold text-cream leading-none ${
          hero ? "text-5xl md:text-6xl" : "text-3xl"
        }`}
      >
        {value}
      </p>

      {sub && <p className="text-xs text-muted mt-2.5">{sub}</p>}
    </div>
  );
}
