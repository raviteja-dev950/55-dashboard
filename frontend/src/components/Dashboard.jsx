import { useEffect, useState } from 'react';
import api from '../api/api';
import StatCard from './StatCard';
import RevenueChart from './RevenueChart';
import RecentOrders from './RecentOrders';

export default function Dashboard(){
  const [stats,setStats]=useState({totalUsers:0,totalRevenue:0,totalOrders:0,growth:0});
  useEffect(()=>{ api.get('/stats').then(res=>setStats(res.data)); },[]);
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Project 55 - Dashboard</h1>
      <div className="grid grid-cols-3 gap-6 mb-6">
        <StatCard title="Total Users" value={stats.totalUsers} growth={stats.growth} />
        <StatCard title="Total Revenue" value={`$${stats.totalRevenue}`} growth={stats.growth} />
        <StatCard title="Total Orders" value={stats.totalOrders} growth={stats.growth} />
      </div>
      <div className="grid grid-cols-2 gap-6">
        <RevenueChart />
        <RecentOrders />
      </div>
    </div>
  );
}