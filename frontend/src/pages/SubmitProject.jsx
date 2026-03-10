import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const SubmitProject = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '', description: '', category: '', technologies: '', github_link: ''
  });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  if (!user || user.role !== 'Student') {
      return (
          <div className="text-center py-20">
              <h2 className="text-3xl font-bold text-red-400">Access Denied</h2>
              <p className="text-gray-400 mt-2">Only registered students can submit projects.</p>
          </div>
      );
  }

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleFileChange = e => setFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    // Use FormData for multi-part requests, allowing both text fields and file uploads
    const submitData = new FormData();
    Object.keys(formData).forEach(key => submitData.append(key, formData[key]));
    if (file) submitData.append('document', file); // Append the PDF document

    try {
      const token = localStorage.getItem('token');
      // POST request to create project with Authorization header
      await axios.post('/api/projects', submitData, {
        headers: {
          'Content-Type': 'multipart/form-data', // Required for file uploads
          'Authorization': `Bearer ${token}`
        }
      });
      setMessage('Project submitted successfully! Awaiting approval.');
      setFormData({ title: '', description: '', category: '', technologies: '', github_link: '' });
      setFile(null);
      // Automatically redirect to gallery after a short delay
      setTimeout(() => navigate('/projects'), 2000);
    } catch (err) {
      setMessage(err.response?.data?.msg || err.response?.data || 'Error submitting project');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="bg-[#162447] p-10 md:p-16 rounded-[48px] shadow-2xl border border-white/5 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-200/5 rounded-full blur-3xl animate-wave"></div>
        
        <div className="relative z-10 text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-black text-white italic uppercase tracking-tighter leading-none mb-4">Launch your <span className="text-yellow-200">Impact.</span></h2>
          <p className="text-slate-500 uppercase tracking-[0.3em] font-bold text-[10px] max-w-md mx-auto">Upload your academic masterpiece to the UCU Innovators Hub gallery</p>
        </div>

        {message && (
          <div className={`p-6 mb-12 rounded-3xl text-center font-bold uppercase tracking-widest text-xs border animate-float ${
              message.includes('success') 
              ? 'bg-green-500/10 text-green-400 border-green-500/30' 
              : 'bg-red-500/10 text-red-400 border-red-500/30'
          }`}>
            {message}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-8">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-3 pl-3">The Project Title *</label>
                <input type="text" name="title" value={formData.title} onChange={handleChange} required placeholder="High Impact Name"
                  className="w-full bg-black/30 border border-white/10 rounded-2xl p-5 text-white outline-none focus:border-yellow-200/50 transition-all font-bold placeholder:opacity-20" />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-3 pl-3">Innovation Summary *</label>
                <textarea name="description" value={formData.description} onChange={handleChange} required rows="5" placeholder="What does it solve?"
                  className="w-full bg-black/30 border border-white/10 rounded-2xl p-5 text-white outline-none focus:border-yellow-200/50 transition-all font-medium placeholder:opacity-20"></textarea>
              </div>
            </div>

            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-4">
                  <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-3 pl-3">Category *</label>
                  <select name="category" value={formData.category} onChange={handleChange} required
                      className="w-full bg-black/30 border border-white/10 rounded-2xl p-5 text-white outline-none focus:border-yellow-200/50 transition-all font-bold appearance-none">
                      <option value="">Select...</option>
                      <option value="Web App">Web App</option>
                      <option value="Mobile App">Mobile App</option>
                      <option value="Machine Learning">Machine Learning</option>
                      <option value="IoT">IoT</option>
                      <option value="Other">Other</option>
                  </select>
                  </div>
                  <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-3 pl-3">GitHub Source</label>
                  <input type="url" name="github_link" value={formData.github_link} onChange={handleChange} placeholder="https://..."
                    className="w-full bg-black/30 border border-white/10 rounded-2xl p-5 text-white outline-none focus:border-yellow-200/50 transition-all font-medium placeholder:opacity-20" />
                  </div>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-3 pl-3">Toolkit (React, Python, etc.) *</label>
                <input type="text" name="technologies" value={formData.technologies} onChange={handleChange} placeholder="Comma separated" required
                    className="w-full bg-black/30 border border-white/10 rounded-2xl p-5 text-white outline-none focus:border-yellow-200/50 transition-all font-bold placeholder:opacity-20" />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-3 pl-3">Full Documentation (PDF) *</label>
                <div className="relative group/file">
                    <input type="file" accept=".pdf" onChange={handleFileChange} required
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20" />
                    <div className="w-full bg-black/20 border-2 border-dashed border-white/10 rounded-2xl p-5 text-center transition-all group-hover/file:border-yellow-200/50 group-hover/file:bg-black/30">
                        <p className="text-white font-black uppercase italic tracking-tighter">{file ? file.name : 'Choose File'}</p>
                        <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">Select your PDF document</p>
                    </div>
                </div>
              </div>
            </div>
          </div>

          <button type="submit" disabled={loading} className={`w-full font-black py-6 rounded-3xl transition-all shadow-2xl text-xl uppercase tracking-tighter ${loading ? 'bg-slate-800 text-slate-600 cursor-not-allowed' : 'bg-white text-blue-900 hover:bg-yellow-200 active:scale-95'}`}>
            {loading ? 'Powering Up...' : 'Blast Off (Submit Project)'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SubmitProject;
