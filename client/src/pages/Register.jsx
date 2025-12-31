import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

// --- PRODUCTION URL CONFIGURATION ---
// Vite projects mein environment variables 'VITE_' se start hote hain
const API_URL = import.meta.env.VITE_API_URL || 'https://smart-placement-system.onrender.com';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student' 
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // API call updated with dynamic URL
      const res = await axios.post(`${API_URL}/api/auth/register`, formData);
      alert(res.data.msg);
      navigate('/login');
    } catch (err) {
      // Error handling for registration
      alert(err.response?.data?.msg || "Registration Failed. Please check your connection.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 p-4">
      <div className="bg-white p-10 rounded-[2rem] shadow-2xl w-full max-w-md border border-blue-100">
        <h2 className="text-4xl font-black text-center text-blue-600 mb-8 tracking-tight font-sans">
          Create Account
        </h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <input 
            type="text" placeholder="Full Name" 
            className="w-full p-4 bg-slate-50 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all"
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
          />
          <input 
            type="email" placeholder="Email Address" 
            className="w-full p-4 bg-slate-50 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all"
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
          <input 
            type="password" placeholder="Password" 
            className="w-full p-4 bg-slate-50 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all"
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
          />
          <select 
            className="w-full p-4 bg-slate-50 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all appearance-none cursor-pointer"
            value={formData.role}
            onChange={(e) => setFormData({...formData, role: e.target.value})}
          >
            <option value="student">Student</option>
            <option value="company">Company</option>
          </select>
          <button className="w-full bg-blue-600 text-white p-4 rounded-2xl font-black text-lg hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 transition-all active:scale-[0.98]">
            Register Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;