import React from 'react';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();

  if (!user) return <div className="text-center py-20 text-indigo-400 text-xl font-bold animate-pulse">Loading Profile...</div>;

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="bg-[#162447] rounded-[48px] border border-white/5 shadow-2xl overflow-hidden relative group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-200/5 rounded-full blur-3xl group-hover:bg-yellow-200/10 transition-colors duration-1000"></div>
        
        {/* Decorative header */}
        <div className="h-48 bg-gradient-to-r from-blue-900 via-blue-800 to-yellow-900 relative">
            <div className="absolute inset-0 bg-black/20 backdrop-blur-sm opacity-50"></div>
            <div className="absolute -bottom-16 left-12 border-8 border-[#162447] rounded-[32px] overflow-hidden bg-[#162447] shadow-2xl">
                <div className="w-32 h-32 bg-white flex items-center justify-center text-4xl font-black text-blue-900 italic transform hover:scale-110 transition-transform">
                    {user.name.charAt(0)}
                </div>
            </div>
        </div>

        <div className="pt-24 pb-16 px-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div>
              <p className="text-[10px] font-black text-yellow-200 uppercase tracking-[0.4em] mb-2 pl-1">Identity Verified</p>
              <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter italic uppercase leading-none">{user.name}</h2>
              <p className="text-slate-500 font-bold text-sm tracking-widest mt-2 uppercase">{user.role} <span className="text-white/20 mx-2">|</span> UCU Innovator</p>
            </div>
            <span className="bg-white/5 text-white px-6 py-2 rounded-2xl text-[10px] font-black border border-white/10 uppercase tracking-widest animate-pulse">Status: Elite</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-6">
              <div className="p-8 bg-black/20 rounded-[32px] border border-white/5 group-hover:border-blue-400/20 transition-all">
                <p className="text-slate-600 uppercase text-[10px] font-black tracking-[0.3em] mb-2">Network Handle (Email)</p>
                <p className="text-xl font-black text-white italic truncate tracking-tight">{user.email}</p>
              </div>
              <div className="p-8 bg-black/20 rounded-[32px] border border-white/5 group-hover:border-blue-400/20 transition-all">
                <p className="text-slate-600 uppercase text-[10px] font-black tracking-[0.3em] mb-2">Service Commencement</p>
                <p className="text-xl font-black text-white italic tracking-tight">{new Date(user.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-8 bg-black/20 rounded-[32px] border border-white/5 group-hover:border-yellow-200/20 transition-all">
                <p className="text-slate-600 uppercase text-[10px] font-black tracking-[0.3em] mb-2">Strategic Faculty ID</p>
                <p className="text-xl font-black text-yellow-200 italic tracking-tight uppercase">{user.faculty_id || 'Classified'}</p>
              </div>
              <div className="p-8 bg-white/5 border-2 border-dashed border-white/5 rounded-[32px] h-[104px] flex items-center justify-center group-hover:border-white/20 transition-all">
                <p className="text-slate-600 italic font-bold uppercase tracking-widest text-[10px] text-center">Expanding digital capabilities...</p>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-10 border-t border-white/5 flex justify-end">
            <button className="px-10 py-5 rounded-[24px] bg-white hover:bg-yellow-200 text-blue-900 font-black text-lg transition-all shadow-2xl uppercase tracking-tighter hover:-translate-y-1 active:scale-95 italic">
              Update Strategic Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
