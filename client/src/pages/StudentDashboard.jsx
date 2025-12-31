import { useState, useEffect } from 'react';
import axios from 'axios';

// --- PRODUCTION URL CONFIGURATION ---
// Vite use kar rahe hain toh VITE_ prefex zaroori hai
const API_URL = import.meta.env.VITE_API_URL || 'https://smart-placement-system.onrender.com';

const StudentDashboard = () => {
  const [profile, setProfile] = useState({
    rollNo: '',
    branch: 'Computer Science',
    cgpa: '',
    skills: ''
  });
  
  const [fetchedData, setFetchedData] = useState(null); 
  const [jobs, setJobs] = useState([]); 
  const [myApplications, setMyApplications] = useState([]); 
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedJob, setSelectedJob] = useState(null); 
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true); 
  const [uploading, setUploading] = useState(false); 
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const config = { headers: { 'x-auth-token': token } };

        // Sabhi links dynamic API_URL use karenge
        const [profileRes, jobsRes, appsRes] = await Promise.all([
          axios.get(`${API_URL}/api/student/me`, config),
          axios.get(`${API_URL}/api/jobs`, config),
          axios.get(`${API_URL}/api/applications/my-applications`, config)
        ]);

        if (profileRes.data) {
          setFetchedData(profileRes.data);
          setProfile({
            rollNo: profileRes.data.rollNo || '',
            branch: profileRes.data.branch || 'Computer Science',
            cgpa: profileRes.data.cgpa || '',
            skills: profileRes.data.skills ? profileRes.data.skills.join(', ') : ''
          });
        }
        setJobs(jobsRes.data);
        setMyApplications(appsRes.data);

      } catch (err) {
        console.error("Fetch Error:", err.response?.data?.msg || err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchAllData();
  }, []);

  const filteredJobs = jobs.filter(job => 
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.companyName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleApply = async (jobId) => {
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { 'x-auth-token': token } };
      // Localhost hatakar dynamic URL lagaya gaya hai
      const res = await axios.post(`${API_URL}/api/applications/apply`, { jobId }, config);
      alert(res.data.msg);
      window.location.reload(); 
    } catch (err) {
      alert(err.response?.data?.msg || "Error applying for this job");
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    setUploading(true);
    setMessage({ text: 'AI is analyzing your profile... ⏳', type: 'info' });
    const formData = new FormData();
    formData.append('rollNo', profile.rollNo);
    formData.append('branch', profile.branch);
    formData.append('cgpa', profile.cgpa);
    formData.append('skills', profile.skills);
    if (file) formData.append('resume', file);

    try {
      const token = localStorage.getItem('token');
      // Profile upload link updated for production
      const res = await axios.post(`${API_URL}/api/student/profile`, formData, {
        headers: { 'Content-Type': 'multipart/form-data', 'x-auth-token': token }
      });
      setMessage({ text: 'Profile & AI Score Sync Successful! ✅', type: 'success' });
      setFetchedData(res.data.profile);
    } catch (err) {
      setMessage({ text: 'Profile sync failed', type: 'error' });
    } finally {
      setUploading(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-zinc-800 pb-8">
          <div>
            <h1 className="text-4xl font-black tracking-tighter text-white">Student Dashboard</h1>
            <p className="text-zinc-400 font-medium">Welcome back, {fetchedData?.name || 'Candidate'}</p>
          </div>
          <div className="relative w-full md:w-96">
            <input 
              type="text" 
              placeholder="Search by role, company, or location..." 
              className="w-full pl-12 pr-4 py-4 bg-zinc-900 border border-zinc-800 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all text-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="absolute left-4 top-4.5 text-zinc-500 text-lg">🔍</span>
          </div>
        </div>

        {/* AI Score Section */}
        {fetchedData?.aiScore && (
          <div className="bg-zinc-900 p-8 rounded-[2rem] border border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-blue-500/10 text-blue-400 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest">System Insights</span>
              </div>
              <h3 className="text-2xl font-black text-white">AI Candidate Profile Score</h3>
              <p className="text-zinc-400 italic mt-3 leading-relaxed">"{fetchedData.aiFeedback}"</p>
            </div>
            <div className="relative">
              <div className="text-6xl font-black text-blue-500 bg-zinc-950 px-10 py-8 rounded-[2.5rem] border border-zinc-800 shadow-inner">
                {fetchedData.aiScore}%
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-zinc-900 p-6 rounded-[2rem] border border-zinc-800">
              <h3 className="text-lg font-black mb-6 flex items-center justify-between">
                Applied Status
                <span className="text-[10px] bg-zinc-800 px-3 py-1 rounded-full text-zinc-500 uppercase">{myApplications.length}</span>
              </h3>
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {myApplications.length > 0 ? myApplications.map((app) => (
                  <div key={app._id} className="p-4 bg-zinc-950 border border-zinc-800 rounded-2xl transition-all">
                    <h4 className="font-bold text-sm text-white">{app.job?.title}</h4>
                    <p className="text-xs text-zinc-500 mb-3">{app.job?.companyName}</p>
                    <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${
                      app.status === 'Shortlisted' ? 'bg-green-500/10 text-green-400' : 
                      app.status === 'Rejected' ? 'bg-red-500/10 text-red-400' : 'bg-orange-500/10 text-orange-400'
                    }`}>
                      {app.status}
                    </span>
                  </div>
                )) : (
                  <p className="text-zinc-600 text-xs italic">No active applications.</p>
                )}
              </div>
            </div>

            <div className="bg-zinc-900 rounded-[2rem] border border-zinc-800 overflow-hidden shadow-xl">
              <div className="bg-blue-600 p-6">
                <h3 className="font-black text-lg">My Profile</h3>
                <p className="text-blue-100 text-[10px] font-bold uppercase tracking-wider">Sync with AI Score Engine</p>
              </div>
              <form onSubmit={handleUpload} className="p-6 space-y-5">
                {message.text && (
                  <div className={`p-3 rounded-xl text-[10px] font-bold ${message.type === 'success' ? 'bg-green-500/10 text-green-400' : 'bg-blue-500/10 text-blue-400'}`}>
                    {message.text}
                  </div>
                )}
                <div className="space-y-4">
                  <input type="number" step="0.01" className="w-full p-4 bg-zinc-950 border border-zinc-800 rounded-xl outline-none focus:ring-1 focus:ring-blue-500 text-xs text-white" 
                    placeholder="Enter CGPA" value={profile.cgpa} onChange={(e) => setProfile({...profile, cgpa: e.target.value})} required />
                  
                  <input type="text" className="w-full p-4 bg-zinc-950 border border-zinc-800 rounded-xl outline-none focus:ring-1 focus:ring-blue-500 text-xs text-white" 
                    placeholder="Skills (React, Node...)" value={profile.skills} onChange={(e) => setProfile({...profile, skills: e.target.value})} />
                </div>
                <label className="block p-6 border border-dashed border-zinc-800 rounded-xl text-center cursor-pointer hover:bg-zinc-950 transition-colors">
                  <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block">Update PDF Resume</span>
                  <input type="file" accept=".pdf" className="hidden" onChange={(e) => setFile(e.target.files[0])} />
                  {file && <p className="text-[9px] text-blue-400 mt-1">{file.name}</p>}
                </label>
                <button disabled={uploading} className="w-full bg-blue-600 text-white py-4 rounded-xl font-black text-sm hover:bg-blue-700 transition-all active:scale-[0.98] disabled:opacity-50">
                  {uploading ? 'SYNCING...' : 'SAVE PROFILE'}
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <h3 className="text-2xl font-black">Active Opportunities</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredJobs.length > 0 ? filteredJobs.map((job) => (
                <div key={job._id} className="bg-zinc-900 p-6 rounded-[2rem] border border-zinc-800 flex flex-col justify-between hover:border-blue-500/50 transition-all group shadow-lg">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div className="h-12 w-12 bg-zinc-950 rounded-xl flex items-center justify-center border border-zinc-800 text-2xl group-hover:scale-110 transition-transform">💼</div>
                      <span className="text-[10px] font-black bg-zinc-950 text-blue-400 border border-zinc-800 px-3 py-1 rounded-lg">💰 {job.salary}</span>
                    </div>
                    <h4 className="text-xl font-black text-white">{job.title}</h4>
                    <p className="text-blue-500 font-bold text-sm mb-1">{job.companyName}</p>
                    <p className="text-zinc-500 text-[10px] font-bold italic mb-4">📍 {job.location}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {job.requirements?.slice(0, 3).map((req, i) => (
                        <span key={i} className="text-[9px] font-black uppercase bg-zinc-950 text-zinc-400 px-2 py-1 rounded border border-zinc-800">
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <button onClick={() => setSelectedJob(job)} className="flex-1 bg-zinc-950 border border-zinc-800 text-zinc-400 py-3 rounded-xl font-black text-xs hover:text-white hover:border-zinc-700 transition-all">
                      DETAILS
                    </button>
                    <button onClick={() => handleApply(job._id)} className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-black text-xs hover:bg-blue-700 transition-all shadow-lg">
                      APPLY NOW
                    </button>
                  </div>
                </div>
              )) : (
                <div className="col-span-full py-20 bg-zinc-900 rounded-[2rem] border border-dashed border-zinc-800 text-center">
                  <p className="text-zinc-600 font-bold uppercase tracking-widest text-xs">No matching roles found</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* View Details Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-xl rounded-[2.5rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="bg-blue-600 p-8">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-black text-white">{selectedJob.title}</h2>
                  <p className="text-blue-100 font-bold">{selectedJob.companyName}</p>
                </div>
                <button onClick={() => setSelectedJob(null)} className="text-white hover:text-red-300 text-2xl font-bold">✕</button>
              </div>
            </div>
            <div className="p-8 space-y-6">
              <div className="space-y-2">
                <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Description</h4>
                <p className="text-sm text-zinc-300 leading-relaxed whitespace-pre-wrap">{selectedJob.description}</p>
              </div>
              <div className="space-y-3">
                <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Requirements</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedJob.requirements?.map((req, i) => (
                    <span key={i} className="text-xs font-bold bg-zinc-950 border border-zinc-800 px-3 py-2 rounded-xl text-blue-400">
                      {req}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-4 flex gap-4 border-t border-zinc-800 text-center">
                <div className="flex-1">
                  <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Location</p>
                  <p className="text-sm font-bold">{selectedJob.location}</p>
                </div>
                <div className="flex-1">
                  <p className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Package</p>
                  <p className="text-sm font-bold text-green-400">{selectedJob.salary}</p>
                </div>
              </div>
              <button 
                onClick={() => { handleApply(selectedJob._id); setSelectedJob(null); }}
                className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black hover:bg-blue-700 transition-all mt-4 shadow-lg active:scale-95"
              >
                CONFIRM APPLICATION
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;