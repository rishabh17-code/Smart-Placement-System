import { useState, useEffect } from 'react';
import axios from 'axios';

// --- PRODUCTION URL CONFIGURATION ---
// Agar aap Vite use kar rahe hain toh 'import.meta.env.VITE_API_URL' use karein.
// Agar Create React App hai toh 'process.env.REACT_APP_API_URL' use karein.
const API_URL = import.meta.env.VITE_API_URL || 'https://smart-placement-system.onrender.com';

const CompanyDashboard = () => {
  const [jobData, setJobData] = useState({
    title: '', companyName: '', description: '', requirements: '', salary: '', location: ''
  });
  
  const [myJobs, setMyJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [posting, setPosting] = useState(false);
  const [selectedJobApplicants, setSelectedJobApplicants] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [activeJob, setActiveJob] = useState(null);

  const token = localStorage.getItem('token');
  const config = { headers: { 'x-auth-token': token } };

  // --- 1. Fetch All Jobs ---
  const fetchJobs = async () => {
    try {
      // Changed localhost to dynamic API_URL
      const res = await axios.get(`${API_URL}/api/jobs`, config);
      setMyJobs(res.data);
    } catch (err) {
      console.error("Fetch Error:", err.response?.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchJobs(); }, []);

  // --- 2. View Pipeline (Applicants + Job Info) ---
  const viewPipeline = async (job) => {
    try {
      setActiveJob(job);
      // Changed localhost to dynamic API_URL
      const res = await axios.get(`${API_URL}/api/applications/job/${job._id}`, config);
      setSelectedJobApplicants(Array.isArray(res.data) ? res.data : []);
      setShowModal(true); 
    } catch (err) {
      alert("Error fetching applicants from Render server.");
    }
  };

  // --- 3. Delete Job ---
  const handleDelete = async (jobId) => {
    if (window.confirm("Are you sure? This will permanently delete the job and all its applications.")) {
      try {
        // Changed localhost to dynamic API_URL
        await axios.delete(`${API_URL}/api/jobs/${jobId}`, config);
        alert("Job Deleted Successfully! ✅");
        fetchJobs(); 
      } catch (err) {
        alert("Delete failed: " + (err.response?.data?.msg || "Unauthorized"));
      }
    }
  };

  // --- 4. Update Status ---
  const handleStatusUpdate = async (appId, newStatus) => {
    try {
      // Changed localhost to dynamic API_URL
      await axios.put(`${API_URL}/api/applications/status/${appId}`, { status: newStatus }, config);
      alert(`Candidate marked as ${newStatus}`);
      
      // Refresh pipeline data using dynamic API_URL
      const res = await axios.get(`${API_URL}/api/applications/job/${activeJob._id}`, config);
      setSelectedJobApplicants(res.data);
    } catch (err) {
      alert("Status update failed");
    }
  };

  // --- 5. Post Job ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setPosting(true);
    try {
      const finalData = {
        ...jobData,
        requirements: jobData.requirements ? jobData.requirements.split(',').map(r => r.trim()) : []
      };
      // Changed localhost to dynamic API_URL
      await axios.post(`${API_URL}/api/jobs`, finalData, config);
      alert("Job Published Successfully! 🚀");
      setJobData({ title: '', companyName: '', description: '', requirements: '', salary: '', location: '' });
      fetchJobs();
    } catch (err) {
      alert(err.response?.data?.msg || "Validation Error: Check Company Name");
    } finally {
      setPosting(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-6 lg:p-12 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* LEFT: FORM SECTION */}
        <div className="lg:col-span-4">
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] sticky top-10 shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="bg-indigo-600 p-2 rounded-xl">✍️</span> Post a Vacancy
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Company Name" className="w-full p-4 bg-slate-950 border border-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                value={jobData.companyName} onChange={(e) => setJobData({...jobData, companyName: e.target.value})} required />
              <input type="text" placeholder="Job Title" className="w-full p-4 bg-slate-950 border border-slate-800 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500"
                value={jobData.title} onChange={(e) => setJobData({...jobData, title: e.target.value})} required />
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Salary" className="w-full p-4 bg-slate-950 border border-slate-800 rounded-2xl outline-none"
                  value={jobData.salary} onChange={(e) => setJobData({...jobData, salary: e.target.value})} />
                <input type="text" placeholder="Location" className="w-full p-4 bg-slate-950 border border-slate-800 rounded-2xl outline-none"
                  value={jobData.location} onChange={(e) => setJobData({...jobData, location: e.target.value})} />
              </div>
              <input type="text" placeholder="Skills (React, Node...)" className="w-full p-4 bg-slate-950 border border-slate-800 rounded-2xl outline-none"
                value={jobData.requirements} onChange={(e) => setJobData({...jobData, requirements: e.target.value})} />
              <textarea placeholder="Job Description" className="w-full p-4 bg-slate-950 border border-slate-800 rounded-2xl h-32 outline-none resize-none"
                value={jobData.description} onChange={(e) => setJobData({...jobData, description: e.target.value})} required />
              <button disabled={posting} className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-2xl font-bold text-lg transition-all active:scale-95 shadow-lg shadow-indigo-500/10">
                {posting ? "Publishing..." : "Deploy Listing"}
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT: JOB CARDS SECTION */}
        <div className="lg:col-span-8">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold text-white tracking-tight">Active Opportunities</h2>
            <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">{myJobs.length} Live</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {myJobs.map(job => (
              <div key={job._id} className="relative bg-slate-900 p-8 rounded-[2.5rem] border border-slate-800 hover:border-indigo-500/50 transition-all flex flex-col justify-between group shadow-xl">
                
                <button 
                  onClick={() => handleDelete(job._id)}
                  className="absolute top-6 right-6 p-2.5 bg-slate-950/50 text-slate-500 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all border border-transparent hover:border-red-500/20 z-10"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>

                <div>
                  <div className="flex justify-between items-start mb-6 pr-10"> 
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 italic">📍 {job.location || 'Remote'}</span>
                    <span className="text-amber-500 font-black text-[10px] uppercase bg-amber-500/10 px-3 py-1.5 rounded-xl border border-amber-500/20">💰 {job.salary}</span>
                  </div>
                  <h4 className="font-bold text-2xl text-white group-hover:text-indigo-400 transition-colors mb-2 leading-tight pr-8">{job.title}</h4>
                  <p className="text-indigo-500 font-bold text-sm mb-6 italic">{job.companyName}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {job.requirements?.map((r, i) => (
                      <span key={i} className="bg-slate-950 text-slate-500 px-3 py-1 rounded-lg text-[9px] font-bold uppercase border border-slate-800">{r}</span>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={() => viewPipeline(job)} 
                  className="w-full bg-white hover:bg-indigo-600 hover:text-white text-slate-950 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all active:scale-[0.97] shadow-lg flex items-center justify-center gap-2"
                >
                  Review Pipeline
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 8l4 4m0 0l-4 4m4-4H3" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MODAL: PIPELINE REVIEW */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 z-[100] animate-in fade-in duration-300">
          <div className="bg-slate-900 border border-slate-800 rounded-[3rem] w-full max-w-3xl max-h-[85vh] overflow-hidden flex flex-col shadow-3xl animate-in zoom-in-95">
            
            <div className="p-8 border-b border-slate-800 flex justify-between items-start">
              <div>
                <h3 className="text-3xl font-black text-white tracking-tighter">{activeJob?.title}</h3>
                <p className="text-indigo-400 font-bold text-sm mt-1 uppercase tracking-widest">{activeJob?.companyName} • Pipeline</p>
              </div>
              <button onClick={() => setShowModal(false)} className="bg-slate-800 hover:bg-red-500/20 hover:text-red-500 p-2.5 rounded-2xl transition-all shadow-inner">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth="3" strokeLinecap="round"/></svg>
              </button>
            </div>

            <div className="overflow-y-auto p-8 space-y-10 custom-scrollbar">
              <div className="space-y-4">
                <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-widest">About the Role</h4>
                <div className="bg-slate-950/50 p-6 rounded-[2rem] border border-slate-800/50">
                   <p className="text-slate-400 text-sm leading-relaxed whitespace-pre-wrap">{activeJob?.description}</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Candidates ({selectedJobApplicants.length})</h4>
                </div>
                
                {selectedJobApplicants.length > 0 ? (
                  <div className="grid grid-cols-1 gap-4">
                    {selectedJobApplicants.map((app) => (
                      <div key={app._id} className="p-6 bg-slate-950 border border-slate-800 rounded-[2.2rem] flex items-center justify-between hover:border-indigo-500/30 transition-all group">
                        <div className="flex items-center space-x-5">
                          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 w-14 h-14 rounded-2xl flex items-center justify-center font-black text-white text-xl">
                            {app.student?.name?.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-lg text-white mb-1 group-hover:text-indigo-400 transition-colors">{app.student?.name}</p>
                            <div className="flex items-center gap-3">
                               <span className={`text-[9px] font-black uppercase px-3 py-1 rounded-full border ${
                                app.status === 'Shortlisted' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 
                                app.status === 'Rejected' ? 'bg-red-500/10 text-red-400 border-red-500/20' : 
                                'bg-amber-500/10 text-amber-400 border-amber-500/20'
                              }`}>
                                {app.status}
                              </span>
                              <a href={app.student?.resumeUrl} target="_blank" rel="noreferrer" className="text-indigo-400 text-[9px] font-black hover:underline tracking-tighter">VIEW RESUME ↗</a>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <button onClick={() => handleStatusUpdate(app._id, 'Shortlisted')} className="p-3 bg-green-500/10 text-green-500 rounded-xl hover:bg-green-500 hover:text-white transition-all shadow-lg" title="Approve">
                             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          </button>
                          <button onClick={() => handleStatusUpdate(app._id, 'Rejected')} className="p-3 bg-slate-800 text-slate-500 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-inner" title="Reject">
                             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20 bg-slate-950/30 rounded-[2.5rem] border border-dashed border-slate-800">
                    <p className="text-slate-600 font-bold uppercase tracking-widest text-[10px] italic">No applications received for this vacancy.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyDashboard;