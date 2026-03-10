import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProjectGallery = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch all approved projects for the public gallery on component mount
    const fetchProjects = async () => {
      try {
        const res = await axios.get('/api/projects');
        setProjects(res.data);
      } catch (err) {
        console.error('Error fetching projects:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  if (loading) {
    return <div className="text-center py-20 text-indigo-400">Loading projects...</div>;
  }

  return (
    <div className="py-10">
      <div className="flex justify-between items-center mb-10 border-b border-gray-700 pb-4">
        <h2 className="text-4xl font-extrabold bg-gradient-to-r from-indigo-400 to-teal-400 bg-clip-text text-transparent">Project Gallery</h2>
        <div className="flex space-x-2">
            <span className="bg-[#1E293B] px-4 py-2 rounded-full text-sm border border-gray-700 text-gray-300">Total Projects: {projects.length}</span>
        </div>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-32 bg-white/5 rounded-[40px] border-2 border-dashed border-white/10">
          <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter mb-4">No Project Superstars Yet.</h3>
          <p className="text-slate-500 text-lg uppercase tracking-widest font-bold">The gallery is waiting for your breakthrough.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map(project => (
            <div key={project.id} className="bg-[#162447] rounded-[32px] overflow-hidden border border-white/5 hover:border-yellow-200/50 transition-all hover:shadow-[0_30px_60px_rgba(0,0,0,0.4)] group duration-500 relative flex flex-col">
                <div className="h-2 bg-gradient-to-r from-blue-600 via-yellow-200 to-white opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute top-6 right-6 bg-yellow-200 text-blue-900 text-[10px] font-black px-3 py-1 rounded-full shadow-lg uppercase tracking-widest z-10">
                    {project.category}
                </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-black mb-4 text-white group-hover:text-yellow-200 transition-colors pr-16 leading-tight uppercase italic">{project.title}</h3>
                <p className="text-slate-400 text-sm mb-6 line-clamp-3 leading-relaxed font-medium">
                  {project.description}
                </p>
                
                <div className="mt-auto">
                    <div className="flex flex-wrap gap-2 mb-6">
                        {project.technologies.split(',').slice(0, 3).map((tech, i) => (
                            <span key={i} className="text-[9px] font-black bg-blue-900/50 px-3 py-1 rounded-full text-blue-300 border border-blue-400/20 uppercase tracking-widest">{tech.trim()}</span>
                        ))}
                    </div>
                    
                    <div className="flex justify-between items-center bg-black/20 p-4 rounded-2xl border border-white/5">
                        <div>
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Innovator</p>
                            <p className="text-sm font-black text-white italic">{project.student_name || 'Anonymous'}</p>
                        </div>
                        <div className="flex space-x-2">
                          {project.github_link && (
                              <a href={project.github_link} target="_blank" rel="noopener noreferrer" 
                                 className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-white hover:text-blue-900 transition-all shadow-xl" title="View Source">
                                   <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.699-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.379.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" /></svg>
                              </a>
                          )}
                          {project.document_url && (
                              <a href={project.document_url} target="_blank" rel="noopener noreferrer"
                                 className="w-10 h-10 bg-yellow-200 border border-yellow-300 rounded-xl flex items-center justify-center text-blue-900 hover:scale-110 transition-transform shadow-xl" title="View Document">
                                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                              </a>
                          )}
                        </div>
                    </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectGallery;
