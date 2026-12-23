export function Panel({ title, delay = 0, className = "", children }) {
  return (
    <section className={`panel rise ${className}`} style={{ animationDelay: `${delay * 70}ms` }}>
      {title && <h3 className="mb-4 font-semibold">{title}</h3>}
      {children}
    </section>
  );
}

export function Ring({ value, label }) {
  return (
    <div className="relative h-32 w-32 shrink-0" role="img" aria-label={`${label}: ${value}%`}>
      <svg viewBox="0 0 100 100" className="-rotate-90" fill="none" strokeWidth="8">
        <circle cx="50" cy="50" r="44" stroke="#ffffff1f" />
        {value > 0 && <circle className="ring-fill" cx="50" cy="50" r="44" stroke="#C6FF3D" strokeLinecap="round" pathLength="100" strokeDasharray={`${value} 100`} />}
      </svg>
      <span className="absolute inset-0 grid place-items-center text-2xl font-bold">{value}%</span>
    </div>
  );
}

export function Sessions({ items }) {
  if (!items.length) return <p className="text-sm text-neutral-400">No workouts yet. Finish a session and it appears here.</p>;
  return (
    <ul className="divide-y divide-white/10">
      {items.map((s) => (
        <li key={s.date} className="flex justify-between gap-3 py-3 text-sm">
          <span>{s.name}<span className="block text-xs text-neutral-400">{new Date(s.date).toLocaleDateString("en", { weekday: "short", day: "numeric", month: "short" })}</span></span>
          <span className="text-right text-neutral-300">{s.count} exercises<span className="block text-xs text-neutral-400">{s.minutes} min</span></span>
        </li>
      ))}
    </ul>
  );
}
