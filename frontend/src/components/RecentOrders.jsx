import { useEffect, useState } from 'react';
import api from '../api/api';
export default function RecentOrders(){
  const [orders,setOrders]=useState([]);
  useEffect(()=>{ api.get('/orders').then(res=>setOrders(res.data)).catch(()=>setOrders([
    {id:1,customer:"Ravi",amount:250,status:"Paid"},
    {id:2,customer:"Teja",amount:120,status:"Pending"},
  ])); },[]);
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h3 className="font-bold mb-4">Recent Orders</h3>
      <table className="w-full text-sm">
        <thead><tr className="text-gray-500"><td>Customer</td><td>Amount</td><td>Status</td></tr></thead>
        <tbody>{orders.map(o=><tr key={o.id} className="border-t"><td className="py-2">{o.customer}</td><td>${o.amount}</td><td>{o.status}</td></tr>)}</tbody>
      </table>
    </div>
  );
}