import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // COLORS for the status pie chart: Green (Approved), Yellow (Pending), Red (Rejected)
  const COLORS = ['#10B981', '#F59E0B', '#EF4444'];

  useEffect(() => {
    // Fetch dashboard statistics including total counts and recent projects
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        // GET request to the analytics endpoint with Authorization header
        const res = await axios.get('/api/analytics/stats', {
            headers: { Authorization: `Bearer ${token}` }
        });
        
        // Transform backend response data into a format compatible with Recharts
        const chartData = res.data.statusCounts.map(item => ({
            name: item.status,
            value: Number(item.count) // Ensure count is a number for the chart
        }));

        setStats({ ...res.data, chartData });
      } catch (err) {
        setError(err.response?.data?.msg || 'Error loading dashboard');
      } finally {
        setLoading(false);
      }
    };

    if (user && user.role === 'Admin') {
        fetchStats();
    } else {
        setLoading(false);
    }
  }, [user]);

  if (!user || user.role !== 'Admin') {
      return (
          <div className="text-center py-20">
              <h2 className="text-3xl font-bold text-red-400">Access Denied</h2>
              <p className="text-gray-400 mt-2">Only Administrators can view the dashboard.</p>
          </div>
      );
  }

  if (loading) return <div className="text-center py-20 text-indigo-400">Loading Analytics...</div>;
  if (error) return <div className="text-center py-20 text-red-400">{error}</div>;

  return (
    <div className="py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-5xl md:text-7xl font-black text-white italic uppercase tracking-tighter leading-none mb-2">Central <span className="text-yellow-200">Command.</span></h2>
            <p className="text-slate-500 uppercase tracking-[0.3em] font-bold text-[10px] pl-1">Admin Analytics & System Oversight</p>
          </div>
          <div className="bg-[#162447] px-6 py-4 rounded-3xl border border-white/5 flex items-center gap-4">
              <div className="p-3 bg-blue-600/20 rounded-2xl">
                  <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
              </div>
              <div>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">Live Database</p>
                  <p className="text-2xl font-black text-white leading-none tracking-tighter italic uppercase">{stats.totalProjects} Projects</p>
              </div>
          </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Chart Section */}
          <div className="bg-[#162447] p-10 rounded-[40px] border border-white/5 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/5 rounded-full blur-3xl group-hover:bg-blue-400/10 transition-colors"></div>
              <h3 className="text-2xl font-black mb-10 text-white italic uppercase tracking-tighter border-b border-white/5 pb-4">Status <span className="text-yellow-200">Metrics</span></h3>
              <div className="h-72">
                {stats.chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie data={stats.chartData} cx="50%" cy="50%" innerRadius={70} outerRadius={90} paddingAngle={8} dataKey="value" stroke="none">
                                {stats.chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <RechartsTooltip 
                                contentStyle={{ backgroundColor: '#0B0E14', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }} 
                                itemStyle={{ color: '#FFFFFF', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '10px' }} 
                            />
                            <Legend iconType="circle" />
                        </PieChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="h-full flex items-center justify-center text-slate-500 font-bold uppercase tracking-widest text-[10px]">No telemetry available.</div>
                )}
              </div>
          </div>

          {/* Recent Projects Table */}
          <div className="bg-[#162447] p-10 rounded-[40px] border border-white/5 shadow-2xl overflow-hidden relative group">
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-yellow-200/5 rounded-full blur-3xl group-hover:bg-yellow-200/10 transition-colors"></div>
             <h3 className="text-2xl font-black mb-10 text-white italic uppercase tracking-tighter border-b border-white/5 pb-4">Live <span className="text-blue-400">Stream</span></h3>
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="text-slate-500">
                            <th className="pb-6 font-black uppercase text-[10px] tracking-widest pl-2">Project</th>
                            <th className="pb-6 font-black uppercase text-[10px] tracking-widest">State</th>
                            <th className="pb-6 font-black uppercase text-[10px] tracking-widest text-right pr-2">Date</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {stats.recentProjects.length > 0 ? stats.recentProjects.map(proj => (
                            <tr key={proj.id} className="group/row hover:bg-white/5 transition-all">
                                <td className="py-6 pl-2">
                                    <p className="text-sm font-black text-white italic uppercase tracking-tight group-hover/row:text-yellow-200 transition-colors mb-1">{proj.title}</p>
                                    <p className="text-[10px] text-slate-600 font-bold uppercase">{proj.category}</p>
                                </td>
                                <td className="py-6">
                                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-dashed ${
                                        proj.status === 'Approved' ? 'bg-green-500/10 text-green-400 border-green-500/30' : 
                                        proj.status === 'Pending' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30' : 
                                        'bg-red-500/10 text-red-400 border-red-500/30'
                                    }`}>
                                        {proj.status}
                                    </span>
                                </td>
                                <td className="py-6 text-right pr-2 text-[10px] font-bold text-slate-700 uppercase tracking-widest">{new Date(proj.created_at).toLocaleDateString()}</td>
                            </tr>
                        )) : (
                            <tr><td colSpan="3" className="py-10 text-center text-slate-500 font-bold uppercase tracking-widest text-[10px]">Scanning for incoming data...</td></tr>
                        )}
                    </tbody>
                </table>
             </div>
          </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
