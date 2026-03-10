import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'Student' });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(formData);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.msg || 'Registration failed');
    }
  };

  return (
    <div className="flex justify-center items-center h-[90vh] px-4 py-10">
      <div className="bg-[#162447] p-10 rounded-[40px] shadow-2xl border border-white/5 w-full max-w-md relative overflow-hidden group">
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-blue-400/10 rounded-full blur-3xl group-hover:bg-blue-400/20 transition-all duration-700"></div>

        <div className="relative z-10">
          <h2 className="text-5xl font-black mb-2 text-center text-white italic uppercase tracking-tighter leading-none">Join the <span className="text-yellow-200">Hub.</span></h2>
          <p className="text-slate-500 text-center uppercase tracking-[0.2em] font-bold text-[10px] mb-8">Register as an UCU Innovator</p>
          
          {error && (
            <div className="bg-red-900/20 border border-red-500/50 text-red-400 text-xs py-3 px-4 rounded-2xl mb-6 text-center font-bold uppercase tracking-widest">
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1.5 pl-2">Full Name</label>
              <input 
                type="text" name="name"
                className="w-full bg-black/30 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-yellow-200/50 transition-all font-medium"
                placeholder="John Doe"
                value={formData.name} onChange={handleChange} required 
              />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1.5 pl-2">Email Address</label>
              <input 
                type="email" name="email"
                className="w-full bg-black/30 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-yellow-200/50 transition-all font-medium"
                placeholder="john@ucu.ac.ug"
                value={formData.email} onChange={handleChange} required 
              />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1.5 pl-2">Security Key (Password)</label>
              <input 
                type="password" name="password"
                className="w-full bg-black/30 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-yellow-200/50 transition-all font-medium"
                placeholder="••••••••"
                value={formData.password} onChange={handleChange} required 
              />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1.5 pl-2">Select Community Role</label>
              <select name="role" value={formData.role} onChange={handleChange} className="w-full bg-black/30 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-yellow-200/50 transition-all font-medium appearance-none">
                <option value="Student">Student</option>
                <option value="Supervisor">Supervisor</option>
                <option value="Admin">Admin</option>
              </select>
            </div>
            <button type="submit" className="w-full bg-white text-blue-900 font-black py-5 rounded-2xl transition-all shadow-xl hover:bg-yellow-200 active:scale-95 uppercase tracking-tighter text-lg mt-4">
              Create Account
            </button>
          </form>
          
          <p className="mt-8 text-center text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed">
            Already registered? <a href="/login" className="text-yellow-200 hover:text-white underline decoration-yellow-600 underline-offset-4">Sign in here</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
