import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

// --- PRODUCTION URL CONFIGURATION ---
const API_URL = import.meta.env.VITE_API_URL || 'https://smart-placement-system.onrender.com';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 1. Backend call (Dynamic URL updated)
      const res = await axios.post(`${API_URL}/api/auth/login`, formData);
      
      // DEBUGGING: Inspect console mein dekhein data kaisa dikh raha hai
      console.log("Full Backend Response:", res.data);

      // 2. Token aur Role extract karein
      const token = res.data.token || res.data.data?.token;
      const role = res.data.role || res.data.data?.role || res.data.user?.role;

      // 3. Validation Check
      if (!token || !role) {
        alert(`Data Missing! Token: ${!!token}, Role: ${!!role}. Console check karein.`);
        return;
      }

      // 4. LocalStorage mein save karein
      localStorage.setItem('token', token);
      localStorage.setItem('role', role);

      alert(`Login Successful! Swagat hai, ${role} 🚀`);
      
      // 5. Role-based Redirect (Case insensitive check)
      const userRole = role.toLowerCase();
      if (userRole === 'company') {
        navigate('/company-dashboard');
      } else if (userRole === 'student') {
        navigate('/student-dashboard');
      } else {
        console.error("Unknown Role:", role);
        navigate('/'); 
      }
      
    } catch (err) {
      console.error("Login Error Details:", err.response?.data);
      alert(err.response?.data?.msg || "Login Failed. Check your connection or credentials.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="bg-white p-10 rounded-[2rem] shadow-2xl w-full max-w-md border border-slate-100">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-black text-slate-800 tracking-tight">Welcome Back</h2>
          <p className="text-slate-500 mt-2 font-medium italic">Smart Placement Portal</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Email Address</label>
            <input 
              type="email" 
              placeholder="rishabh@example.com" 
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all"
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
            />
          </div>
          <button className="w-full bg-blue-600 text-white p-4 rounded-2xl font-black text-lg hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 transition-all active:scale-[0.98]">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;