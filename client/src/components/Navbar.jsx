import { useNavigate, Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  // Helper function to check if a path is active
  const isActive = (path) => location.pathname === path;

  // Reusable Nav Link Component for consistent styling
  const NavItem = ({ to, children }) => (
    <Link
      to={to}
      className={`relative px-1 py-2 text-sm font-semibold transition-all duration-300 group ${
        isActive(to) ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900'
      }`}
    >
      {children}
      {/* Active Underline Animation */}
      <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 transform origin-left transition-transform duration-300 ${isActive(to) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50'}`} />
    </Link>
  );

  return (
    <nav className="sticky top-0 z-[100] w-full bg-white/80 backdrop-blur-md border-b border-slate-200/60 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo & Main Nav */}
          <div className="flex items-center space-x-10">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-xl italic">P</span>
              </div>
              <span className="text-xl font-black text-slate-900 tracking-tighter uppercase">
                Smart<span className="text-indigo-600">Hire</span>
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <NavItem to="/">Home</NavItem>
              {!token && (
                <>
                  <NavItem to="/student">For Students</NavItem>
                  <NavItem to="/recruiter">For Recruiters</NavItem>
                </>
              )}
              {token && role === 'student' && <NavItem to="/student-dashboard">My Applications</NavItem>}
              {token && role === 'company' && <NavItem to="/company-dashboard">Recruiter Panel</NavItem>}
            </div>
          </div>

          {/* Right Side: Auth Actions */}
          <div className="flex items-center space-x-5">
            {token ? (
              <div className="flex items-center space-x-6">
                {/* Role Badge */}
                <span className={`hidden sm:inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  role === 'company' 
                  ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' 
                  : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                }`}>
                  {role === 'company' ? 'Recruiter Account' : 'Student'}
                </span>

                <button 
                  onClick={handleLogout}
                  className="text-sm font-bold text-slate-600 hover:text-red-600 transition-colors flex items-center gap-2 group"
                >
                  <span>Sign Out</span>
                  <svg 
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform" 
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7" />
                  </svg>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link 
                  to="/login" 
                  className="text-sm font-bold text-slate-600 hover:text-indigo-600 px-4 py-2 transition-colors"
                >
                  Log In
                </Link>
                <Link 
                  to="/register" 
                  className="bg-indigo-600 text-white text-sm px-6 py-2.5 rounded-full font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-indigo-300 transition-all active:scale-95"
                >
                  Join the Portal
                </Link>
              </div>
            )}

            {/* Mobile Menu Icon (Placeholder for functionality) */}
            <div className="md:hidden">
              <button className="p-2 text-slate-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;