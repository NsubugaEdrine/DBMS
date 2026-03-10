import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import SubmitProject from './pages/SubmitProject';
import ProjectGallery from './pages/ProjectGallery';
import AdminDashboard from './pages/AdminDashboard';
import MyProjects from './pages/MyProjects';
import Profile from './pages/Profile';

// Navbar component handles navigation and shows conditional links based on auth status
const Navbar = () => {
  const { user, logout } = useAuth();
  
  return (
    <header className="p-4 border-b border-white/5 bg-[#1B3B8A]/90 backdrop-blur-xl sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        {/* Branding/Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
             <span className="text-blue-900 font-black text-xl">L</span>
          </div>
          <span className="text-2xl font-black text-white italic tracking-tighter uppercase">
            UCU <span className="text-yellow-200">Innovators</span> Hub
          </span>
        </Link>
        <nav>
          <ul className="flex space-x-8 text-xs font-bold items-center uppercase tracking-widest">
            <li><Link to="/" className="text-white hover:text-yellow-200 transition-colors">Home</Link></li>
            <li><Link to="/projects" className="text-white hover:text-yellow-200 transition-colors">Gallery</Link></li>
            {/* Show links based on role */}
            {user && user.role === 'Student' && (
               <>
                 <li><Link to="/submit" className="text-white hover:text-yellow-200 transition-colors">Submit</Link></li>
                 <li><Link to="/my-projects" className="text-white hover:text-yellow-200 transition-colors">My Submissions</Link></li>
               </>
            )}
            {user && user.role === 'Admin' && (
               <li><Link to="/dashboard" className="text-white hover:text-yellow-200 transition-colors">Dashboard</Link></li>
            )}
            {/* Conditional Login/Logout */}
            {user ? (
              <>
                <li className="text-yellow-100 hidden md:block opacity-75">Hi, <Link to="/profile" className="text-white font-black hover:underline">{user.name}</Link></li>
                <li><button onClick={logout} className="px-5 py-2 rounded-full border-2 border-white/20 hover:bg-white hover:text-blue-900 transition-all text-[10px] font-black tracking-tighter">Logout</button></li>
              </>
            ) : (
              <li><Link to="/login" className="px-6 py-2.5 rounded-full bg-white text-blue-900 hover:bg-yellow-200 transition-all font-black shadow-xl">Login</Link></li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

// Main App component
const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-[#0B0E14] text-white font-sans selection:bg-yellow-200 selection:text-blue-900">
          <Navbar />
          <main className="container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<HomeOverview />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/submit" element={<SubmitProject />} />
              <Route path="/projects" element={<ProjectGallery />} />
              <Route path="/dashboard" element={<AdminDashboard />} />
              <Route path="/my-projects" element={<MyProjects />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
};

const HomeOverview = () => (
  <div className="relative pt-16 pb-32 overflow-hidden px-4">
    {/* Decorative Elements inspired by the milk can */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-b from-blue-600/20 to-transparent blur-[150px] -z-10"></div>
    <div className="absolute -top-24 -right-24 w-96 h-96 bg-yellow-200/10 rounded-full blur-[100px] animate-wave"></div>
    <div className="absolute top-1/2 -left-24 w-80 h-80 bg-blue-600/10 rounded-full blur-[80px] animate-float"></div>

    <div className="text-center relative z-10">
      <div className="inline-block px-4 py-1 rounded-full bg-blue-900/50 border border-blue-400/30 text-blue-300 text-[10px] font-black uppercase tracking-[0.3em] mb-6 animate-pulse">
        Fueling Future Leaders
      </div>
      <h2 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-none italic uppercase">
        Innovate. <span className="text-transparent bg-clip-text bg-gradient-to-tr from-white to-yellow-200">Inspire.</span><br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-tr from-yellow-200 to-white">Impact.</span>
      </h2>
      <p className="text-slate-400 mb-14 max-w-2xl mx-auto text-lg md:text-xl font-medium leading-relaxed">
        The primary hub for UCU innovators. Share your projects, collaborate with peers, and showcase your potential to the world.
      </p>
      
      <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
        <Link to="/projects">
          <button className="group relative px-10 py-5 rounded-2xl bg-white text-blue-900 font-black text-xl uppercase tracking-tighter shadow-[0_20px_50px_rgba(255,255,255,0.1)] hover:shadow-white/20 transition-all hover:-translate-y-1 active:scale-95 flex items-center gap-3">
            Get Started
            <div className="w-3 h-3 bg-blue-900 rounded-full group-hover:w-8 group-hover:translate-x-1 transition-all"></div>
          </button>
        </Link>
        <Link to="/submit">
          <button className="px-10 py-5 rounded-2xl bg-blue-900 border-2 border-white/10 hover:border-yellow-200/50 text-white font-black text-xl uppercase tracking-tighter transition-all hover:bg-blue-800 active:scale-95">
            Submit Ideas
          </button>
        </Link>
      </div>

      <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
         {['150+ Projects', '30+ Faculties', '1.2k Students', 'Unlimited Ideas'].map((stat, i) => (
            <div key={i} className="p-6 bg-white/5 border border-white/5 rounded-3xl backdrop-blur-md">
               <p className="text-2xl font-black text-white">{stat.split(' ')[0]}</p>
               <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{stat.split(' ').slice(1).join(' ')}</p>
            </div>
         ))}
      </div>
    </div>
  </div>
);

export default App;
