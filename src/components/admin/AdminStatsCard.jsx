export default function AdminStatsCard({
  title,
  value,
  color,
}) {
  return (
    <div className="glass-card rounded-[30px] p-6 hover:scale-105 transition duration-300">

      <h3 className="text-gray-500 text-sm">
        {title}
      </h3>

      <h2
        className={`text-4xl font-bold mt-2 ${color}`}
      >
        {value}
      </h2>
    </div>
  );
}