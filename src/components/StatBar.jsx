export default function StatBar({ label, stars }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-[10px] md:text-xs text-zinc-400 uppercase tracking-wide truncate">{label}</span>
      <div className="flex gap-0.5 md:gap-1 shrink-0">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${i <= stars ? 'bg-accent' : 'bg-surface-elevated'}`}
          />
        ))}
      </div>
    </div>
  );
}
