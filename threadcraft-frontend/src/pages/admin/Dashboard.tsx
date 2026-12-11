import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminApi } from '../../api/admin';
import { useAuth } from '../../context/AuthContext';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    async function fetchStats() {
      try {
        const data = await adminApi.getDashboardStats();
        setStats(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  if (loading) return (
    <div className="min-h-screen bg-[#18181B] flex items-center justify-center text-[#A0A0A6] font-mono">
      Loading analytics...
    </div>
  );

  if (!stats) return (
    <div className="min-h-screen bg-[#18181B] flex items-center justify-center text-[#FF6B4A] font-mono">
      Failed to load dashboard data.
    </div>
  );

  return (
    <div className="min-h-screen bg-[#18181B] pt-24 px-6 pb-12 relative overflow-hidden">
      
      {/* Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#8B6BFF]/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#3EE3A6]/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="flex justify-between items-end mb-10">
          <div>
            <h1 className="font-sora font-bold text-3xl text-white">
              {user?.role === 'OWNER' ? 'Owner Dashboard' : 'Staff Dashboard'}
            </h1>
            <p className="text-[#A0A0A6] mt-1">Store performance overview</p>
          </div>
          <Link to="/admin/orders" className="bg-white text-black px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-gray-200 transition-all shadow-lg shadow-black/20">
            View Orders
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          
          {/* Revenue Card */}
          <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-2xl shadow-black/40">
            <p className="text-[#A0A0A6] text-sm mb-2 font-medium">Total Revenue</p>
            <p className="font-mono text-3xl text-[#3EE3A6] font-bold">
              {Number(stats.totalRevenue).toLocaleString()} <span className="text-lg text-[#A0A0A6] font-normal">RWF</span>
            </p>
          </div>
          
          {/* Orders Card */}
          <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-2xl shadow-black/40">
            <p className="text-[#A0A0A6] text-sm mb-2 font-medium">Total Orders</p>
            <p className="font-mono text-3xl text-white font-bold">
              {stats.totalOrders}
            </p>
          </div>
          
          {/* Low Stock Card */}
          <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-2xl shadow-black/40 relative overflow-hidden group">
            <p className="text-[#A0A0A6] text-sm mb-2 font-medium">Low Stock Alerts</p>
            <div className="flex items-center gap-3">
              <p className="font-mono text-3xl text-[#FF6B4A] font-bold">
                {stats.lowStockVariants}
              </p>
              {stats.lowStockVariants > 0 && (
                <Link to="/admin/stock" className="text-[10px] font-mono uppercase bg-[#FF6B4A]/10 text-[#FF6B4A] px-2 py-1 rounded border border-[#FF6B4A]/20 hover:bg-[#FF6B4A]/20 transition-colors">
                  Restock Now
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Analytics Chart */}
        <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 shadow-2xl shadow-black/40 mb-10">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-sora font-bold text-xl text-white">Revenue (Last 7 Days)</h2>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.salesByDay} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3EE3A6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3EE3A6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#A0A0A6', fontSize: 12, fontFamily: 'monospace'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#A0A0A6', fontSize: 12, fontFamily: 'monospace'}} tickFormatter={(value) => `${value / 1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181B', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }}
                  itemStyle={{ color: '#3EE3A6', fontWeight: 'bold' }}
                  formatter={(value: number) => [`${value.toLocaleString()} RWF`, 'Revenue']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#3EE3A6" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Orders */}
        <h2 className="font-sora font-bold text-xl text-white mb-6">Recent Orders</h2>
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl shadow-black/40 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-white/5 text-[#A0A0A6] text-xs font-mono uppercase tracking-widest border-b border-white/10">
              <tr>
                <th className="p-4 pl-6">Order</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Total</th>
                <th className="p-4 pr-6">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {stats.recentOrders.map((order: any) => (
                <tr key={order.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4 pl-6 font-mono text-white">{order.orderNumber}</td>
                  <td className="p-4 text-[#A0A0A6]">
                    {order.user ? `${order.user.firstName} ${order.user.lastName}` : order.guestEmail}
                  </td>
                  <td className="p-4 font-mono text-[#3EE3A6]">
                    {Number(order.total).toLocaleString()} RWF
                  </td>
                  <td className="p-4 pr-6">
                    <span className={`text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-md border backdrop-blur-sm ${
                      order.status === 'PAID' || order.status === 'DELIVERED' ? 'border-[#3EE3A6]/30 text-[#3EE3A6] bg-[#3EE3A6]/10' :
                      order.status === 'PENDING' ? 'border-[#FF6B4A]/30 text-[#FF6B4A] bg-[#FF6B4A]/10' :
                      'border-white/20 text-[#A0A0A6] bg-white/5'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}