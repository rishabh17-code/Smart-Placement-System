import { useState, useEffect } from 'react';
import axios from 'axios';
import { Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';  
import StudentDashboard from './pages/StudentDashboard';
import CompanyDashboard from './pages/CompanyDashboard';
import Navbar from './components/Navbar'; 
import ProtectedRoute from './components/ProtectedRoute';

const API_URL = import.meta.env.VITE_API_URL || 'https://smart-placement-system.onrender.com';

// --- PREMIUM DARK HOME PAGE COMPONENT ---
const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPublicJobs = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/jobs`);
        if (res.data) {
          setJobs(res.data.slice(0, 6));
        }
      } catch (err) {
        console.error("Home page jobs fetch error:", err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchPublicJobs();
  }, []);

  return (
    <div className="bg-slate-950 text-slate-200 selection:bg-indigo-500/30 font-sans antialiased">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 md:px-6">
        {/* Modern Background Noise/Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full">
           <div className="absolute top-20 left-[-10%] w-[50%] h-[50%] bg-indigo-600/10 rounded-full blur-[140px]" />
           <div className="absolute bottom-10 right-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-6xl mx-auto text-center z-10">
          <div className="inline-flex items-center gap-2 bg-slate-900/50 backdrop-blur-md border border-slate-800 px-4 py-2 rounded-full mb-10 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Next-Gen Hiring Ecosystem</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter mb-8 leading-[1.05]">
            Land your <span className="italic font-serif">dream</span> <br /> 
            <span className="bg-gradient-to-r from-indigo-400 via-blue-500 to-indigo-600 bg-clip-text text-transparent">Career Path.</span>
          </h1>

          <p className="text-base md:text-xl text-slate-400 max-w-3xl mx-auto mb-14 leading-relaxed font-medium">
            A specialized recruitment ecosystem for BBDU. We bridge the gap between ambitious students and high-growth companies with data-driven matching.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link to="/register" className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-[0_20px_40px_-15px_rgba(79,70,229,0.4)] transition-all hover:-translate-y-1 active:scale-95">
              Start as Student
            </Link>
            <Link to="/login" className="w-full sm:w-auto bg-slate-900/80 backdrop-blur-sm border border-slate-800 hover:border-slate-600 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all active:scale-95">
              Recruiter Access
            </Link>
          </div>

          {/* Trust Signal: Company Logos Marquee */}
          <div className="mt-24">
             <p className="text-[10px] uppercase font-bold text-slate-600 tracking-widest mb-8">Trusted by industry leaders</p>
             <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500">
                <span className="text-xl font-bold">GOOGLE</span>
                <span className="text-xl font-bold">META</span>
                <span className="text-xl font-bold">ADOBE</span>
                <span className="text-xl font-bold">MICROSOFT</span>
                <span className="text-xl font-bold">AMAZON</span>
             </div>
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="py-24 border-y border-slate-900 bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: "Active Jobs", val: "1.2k+" },
              { label: "Partner Brands", val: "450+" },
              { label: "Placed Students", val: "8k+" },
              { label: "Top Package", val: "₹45 LPA" }
            ].map((stat, i) => (
              <div key={i} className="group cursor-default">
                <h3 className="text-4xl md:text-5xl font-black text-white group-hover:text-indigo-500 transition-colors">{stat.val}</h3>
                <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-3">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. EXPLORE OPENINGS (LIVE JOB FEED) */}
      <section className="py-32 px-6 max-w-7xl mx-auto" id="jobs">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-6 text-center md:text-left">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">Featured Opportunities</h2>
            <p className="text-slate-500 mt-4 text-lg font-medium">Handpicked roles from our top-tier corporate partners.</p>
          </div>
          <Link to="/login" className="px-6 py-3 bg-slate-900 border border-slate-800 rounded-xl text-indigo-400 font-bold hover:bg-slate-800 transition-all flex items-center gap-2">
            View All Positions <span>→</span>
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => <div key={i} className="h-80 bg-slate-900/50 rounded-3xl animate-pulse border border-slate-800" />)}
          </div>
        ) : jobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {jobs.map((job) => (
              <div key={job._id} className="p-8 bg-slate-900/30 border border-slate-800/60 rounded-[2rem] hover:border-indigo-500/50 hover:bg-slate-900/60 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 blur-3xl rounded-full group-hover:bg-indigo-500/10 transition-colors"></div>
                
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-8">
                    <div className="h-14 w-14 bg-slate-950 rounded-2xl flex items-center justify-center border border-slate-800 text-2xl group-hover:scale-110 transition-transform">
                       💼
                    </div>
                    <span className="bg-emerald-500/10 text-emerald-500 font-black text-[9px] px-3 py-1.5 rounded-full border border-emerald-500/20 uppercase tracking-widest">
                      Active Now
                    </span>
                  </div>

                  <h4 className="text-2xl font-black text-white group-hover:text-indigo-400 transition-colors tracking-tight mb-2 leading-tight">
                    {job.title}
                  </h4>
                  <p className="text-slate-300 font-bold text-sm mb-1">{job.companyName}</p>
                  <div className="flex items-center gap-4 mt-3">
                     <span className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">📍 {job.location}</span>
                     <span className="text-amber-500 text-[10px] font-bold uppercase tracking-widest">💰 {job.salary}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mt-8">
                    {job.requirements?.slice(0, 3).map((req, i) => (
                      <span key={i} className="text-[9px] font-black uppercase bg-slate-950/80 text-slate-400 px-3 py-1.5 rounded-lg border border-slate-800 group-hover:border-slate-700 transition-colors">
                        {req}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-10 pt-6 border-t border-slate-800/50">
                   <Link to="/login" className="block w-full text-center py-4 bg-white/5 hover:bg-indigo-600 text-slate-300 hover:text-white rounded-2xl font-bold text-xs uppercase tracking-[0.2em] transition-all">
                      Login to Details
                   </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-slate-900/20 rounded-[3rem] border-2 border-dashed border-slate-800">
            <p className="text-slate-500 font-black uppercase tracking-widest text-sm italic">New openings arriving soon. Stay tuned!</p>
          </div>
        )}
      </section>

      {/* 4. FEATURES SECTION */}
      <section className="py-32 px-6 max-w-7xl mx-auto border-t border-slate-900">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {[
            { title: "One-Click Apply", desc: "Your pre-verified profile and AI-scored resume are sent to recruiters instantly.", icon: "⚡" },
            { title: "Real-time Alerts", desc: "Never miss a status update. Get notified from application to final offer.", icon: "🔔" },
            { title: "Smart Matching", desc: "Our algorithm highlights jobs that match your unique skill set and CGPA.", icon: "🎯" }
          ].map((feat, i) => (
            <div key={i} className="group">
              <div className="text-4xl mb-6 grayscale group-hover:grayscale-0 transition-all">{feat.icon}</div>
              <h4 className="text-white font-black text-2xl mb-4 italic tracking-tight">{feat.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto bg-gradient-to-br from-indigo-600 via-blue-700 to-indigo-800 rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter">Your career trajectory <br/> starts today.</h2>
            <p className="text-indigo-100 mb-14 text-lg md:text-xl font-medium max-w-2xl mx-auto">Join the portal today and get noticed by recruiters looking for top talent at BBDU.</p>
            <Link to="/register" className="bg-white text-indigo-700 px-14 py-6 rounded-2xl font-black text-xl hover:bg-slate-100 hover:scale-105 transition-all inline-block shadow-2xl">
              Join the Ecosystem
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 border-t border-slate-900 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 items-center text-center md:text-left">
            <div>
               <h3 className="text-xl font-black text-white tracking-tighter">Smart<span className="text-indigo-500">Hire</span></h3>
               <p className="text-slate-600 text-[10px] font-bold uppercase tracking-widest mt-2">BBDU Campus Recruitment</p>
            </div>
            <div className="flex justify-center gap-8 font-bold text-xs text-slate-500 uppercase tracking-widest">
               <a href="https://x.com/Rishabhsin456" className="hover:text-white transition-colors">twitter</a>
               <a href="https://www.linkedin.com/in/rishabh-singh-8273292a3 linkedin link" className="hover:text-white transition-colors">LinkedIn</a>
               <a href="#" className="hover:text-white transition-colors">Support</a>
            </div>
            <p className="text-slate-600 text-[10px] font-bold uppercase tracking-[0.3em] md:text-right">
                BUILD for 2026 placement
            </p>
        </div>
      </footer>
    </div>
  );
};

// --- MAIN APP COMPONENT ---
function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar /> 
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} /> 
          
          <Route 
            path="/student-dashboard" 
            element={
              <ProtectedRoute allowedRole="student">
                <StudentDashboard />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/company-dashboard" 
            element={
              <ProtectedRoute allowedRole="company">
                <CompanyDashboard />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;