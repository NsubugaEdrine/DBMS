import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.msg || 'Login failed');
    }
  };

  return (
    <div className="flex justify-center items-center h-[80vh] px-4">
      <div className="bg-[#162447] p-10 rounded-[40px] shadow-2xl border border-white/5 w-full max-w-md relative overflow-hidden group">
        {/* Decorative background circle */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-200/10 rounded-full blur-3xl group-hover:bg-yellow-200/20 transition-all duration-700"></div>
        
        <div className="relative z-10">
          <h2 className="text-5xl font-black mb-2 text-center text-white italic uppercase tracking-tighter leading-none">Welcome <span className="text-yellow-200">Back.</span></h2>
          <p className="text-slate-500 text-center uppercase tracking-[0.2em] font-bold text-[10px] mb-10">Access your UCU Innovators profile</p>
          
          {error && (
            <div className="bg-red-900/20 border border-red-500/50 text-red-400 text-xs py-3 px-4 rounded-2xl mb-6 text-center font-bold uppercase tracking-widest leading-none">
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 pl-2">Email Address</label>
              <input 
                type="email" 
                className="w-full bg-black/30 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-yellow-200/50 transition-all font-medium"
                placeholder="innovator@ucu.ac.ug"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 pl-2">Password</label>
              <input 
                type="password" 
                className="w-full bg-black/30 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-yellow-200/50 transition-all font-medium"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>
            <button type="submit" className="w-full bg-white text-blue-900 font-black py-5 rounded-2xl transition-all shadow-xl hover:bg-yellow-200 active:scale-95 uppercase tracking-tighter text-lg mt-4">
              Sign In
            </button>
          </form>
          
          <p className="mt-8 text-center text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed">
            New to the Hub? <a href="/register" className="text-yellow-200 hover:text-white underline decoration-yellow-600 underline-offset-4">Create an account</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
