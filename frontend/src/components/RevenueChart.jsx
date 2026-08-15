import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
const data = [
  { name: 'Jan', revenue: 4000 }, { name: 'Feb', revenue: 3000 },
  { name: 'Mar', revenue: 5000 }, { name: 'Apr', revenue: 8000 },
  { name: 'May', revenue: 6000 }, { name: 'Jun', revenue: 9000 },
];
export default function RevenueChart(){
  return (
    <div className="bg-white p-6 rounded-xl shadow h-80">
      <h3 className="font-bold mb-4">Revenue Overview</h3>
      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={data}><XAxis dataKey="name"/><YAxis/><Tooltip/><Bar dataKey="revenue" fill="#4f46e5" /></BarChart>
      </ResponsiveContainer>
    </div>
  );
}