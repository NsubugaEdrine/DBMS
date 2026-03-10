import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const MyProjects = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyProjects = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('/api/projects/my', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProjects(res.data);
      } catch (err) {
        console.error('Error fetching your projects:', err);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchMyProjects();
    }
  }, [user]);

  if (loading) return <div className="text-center py-20 text-indigo-400">Loading your submissions...</div>;

  return (
    <div className="py-12">
      <div className="mb-12">
        <h2 className="text-5xl md:text-7xl font-black text-white italic uppercase tracking-tighter leading-none mb-2">My <span className="text-yellow-200">Quest.</span></h2>
        <p className="text-slate-500 uppercase tracking-[0.3em] font-bold text-[10px] pl-1">Tracking your journey in the UCU Innovators Hub</p>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-32 bg-white/5 rounded-[40px] border-2 border-dashed border-white/10">
          <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter mb-4">No Missions Logged.</h3>
          <p className="text-slate-500 text-lg uppercase tracking-widest font-bold mb-10">Your first submission is the start of something big.</p>
          <a href="/submit" className="px-10 py-5 rounded-3xl bg-white text-blue-900 font-black uppercase italic tracking-tight hover:bg-yellow-200 transition-all shadow-xl">Start Submission</a>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8">
          {projects.map((project, index) => (
            <div key={project.id} className="bg-[#162447] p-10 rounded-[32px] border border-white/5 hover:border-yellow-200/50 transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/5 rounded-full blur-3xl group-hover:bg-blue-400/10 transition-colors"></div>
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center relative z-10">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-3">
                      <span className="text-slate-700 font-black text-lg italic tracking-tighter uppercase">ID #{projects.length - index}</span>
                      <h3 className="text-2xl font-black text-white group-hover:text-yellow-200 transition-colors uppercase italic tracking-tight">{project.title}</h3>
                  </div>
                  <p className="text-slate-400 text-sm mb-6 line-clamp-2 max-w-3xl leading-relaxed font-medium">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                      {project.technologies.split(',').map((tech, i) => (
                          <span key={i} className="text-[9px] font-black bg-black/40 px-3 py-1 rounded-full text-blue-300 border border-blue-400/20 uppercase tracking-widest">{tech.trim()}</span>
                      ))}
                  </div>
                </div>
                
                <div className="mt-8 md:mt-0 flex flex-col items-end gap-3">
                  <span className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border border-dashed shadow-2xl ${
                      project.status === 'Approved' ? 'bg-green-500/10 text-green-400 border-green-500/30' : 
                      project.status === 'Pending' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30' : 
                      'bg-red-500/10 text-red-400 border-red-500/30'
                  }`}>
                    {project.status}
                  </span>
                  <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">Logged {new Date(project.created_at).toLocaleDateString()}</p>
                  
                  {project.document_url && (
                      <a href={project.document_url} target="_blank" rel="noopener noreferrer" className="mt-4 px-6 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-xs text-white font-black hover:bg-white hover:text-blue-900 transition-all uppercase tracking-tight flex items-center space-x-2">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                          <span>Review Document</span>
                      </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyProjects;
