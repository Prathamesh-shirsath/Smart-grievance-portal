export default function StatsCard({
  title,
  value,
  color,
}) {
  return (
    <div className="glass-card rounded-3xl p-6 hover:scale-105 transition duration-300">
      <h3 className="text-gray-500 text-sm">
        {title}
      </h3>

      <h2
        className={`text-3xl font-bold mt-2 ${color}`}
      >
        {value}
      </h2>
    </div>
  );
}