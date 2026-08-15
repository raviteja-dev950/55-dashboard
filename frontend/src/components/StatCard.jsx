export default function StatCard({ title, value, growth }) {
    return (
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-gray-500 text-sm">{title}</h3>
        <h2 className="text-2xl font-bold mt-2">{value}</h2>
        <p className="text-green-500 text-sm mt-1">+{growth}% growth</p>
      </div>
    );
  }