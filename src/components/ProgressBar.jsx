export default function ProgressBar({ current, total, roundName }) {
  const pct = (current / total) * 100;

  return (
    <div className="w-full max-w-3xl mx-auto mb-6">
      <div className="flex justify-between items-center mb-2 text-sm">
        <span className="text-accent font-semibold">{roundName}</span>
        <span className="text-gray-400">Game {current} of {total}</span>
      </div>
      <div className="w-full bg-court-light rounded-full h-2.5 overflow-hidden">
        <div
          className="bg-accent h-2.5 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
