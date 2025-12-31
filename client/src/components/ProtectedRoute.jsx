import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRole }) => {
  const token = localStorage.getItem('token');
  const userRole = localStorage.getItem('role');

  // 1. Agar login hi nahi hai, toh login page par bhejein
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // 2. Agar login hai par role galat hai (e.g. Student trying to open Company Dashboard)
  // Hum allowedRole check karte hain jo App.jsx se aayega
  if (allowedRole && userRole !== allowedRole) {
    return <Navigate to="/" replace />;
  }

  // Sab sahi hai toh dashboard dikhayein
  return children;
};

export default ProtectedRoute;