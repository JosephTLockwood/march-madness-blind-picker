export default function StatBar({ label, stars }) {
  return (
    <div className="flex items-center justify-between gap-3 py-1">
      <span className="text-sm text-gray-400 w-28 text-left shrink-0">{label}</span>
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <span key={i} className={`text-lg ${i <= stars ? 'star-filled' : 'star-empty'}`}>
            ★
          </span>
        ))}
      </div>
    </div>
  );
}
