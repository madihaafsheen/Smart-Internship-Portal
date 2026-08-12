import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';
import { Briefcase, Menu, X, LogOut, User, LayoutDashboard, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setProfileDropdownOpen(false);
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!user) return '/';
    if (user.role === 'Student') return '/student-dashboard';
    if (user.role === 'Company') return '/company-dashboard';
    if (user.role === 'Admin') return '/admin-dashboard';
    return '/';
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 font-bold text-xl text-primary-600 dark:text-primary-400">
              <Briefcase className="h-6 w-6 stroke-[2.5]" />
              <span className="font-sans tracking-tight">SmartIntern</span>
            </Link>
            
            <div className="hidden md:flex ml-10 space-x-6">
              <Link
                to="/"
                className={`flex items-center text-sm font-medium ${
                  isActive('/') ? 'text-primary-600 dark:text-primary-400' : 'text-slate-600 hover:text-slate-900 dark:text-slate-350 dark:hover:text-white'
                }`}
              >
                Home
              </Link>
              <Link
                to="/internships"
                className={`flex items-center text-sm font-medium ${
                  isActive('/internships') ? 'text-primary-600 dark:text-primary-400' : 'text-slate-600 hover:text-slate-900 dark:text-slate-350 dark:hover:text-white'
                }`}
              >
                Internships
              </Link>
              <Link
                to="/about"
                className={`flex items-center text-sm font-medium ${
                  isActive('/about') ? 'text-primary-600 dark:text-primary-400' : 'text-slate-600 hover:text-slate-900 dark:text-slate-350 dark:hover:text-white'
                }`}
              >
                About
              </Link>
              <Link
                to="/contact"
                className={`flex items-center text-sm font-medium ${
                  isActive('/contact') ? 'text-primary-600 dark:text-primary-400' : 'text-slate-600 hover:text-slate-900 dark:text-slate-350 dark:hover:text-white'
                }`}
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all focus:outline-none"
                  aria-label="User profile settings menu"
                >
                  <div className="h-8 w-8 rounded-lg bg-primary-100 dark:bg-primary-950 flex items-center justify-center text-primary-700 dark:text-primary-300 font-bold overflow-hidden border border-primary-200 dark:border-primary-900">
                    {user.profileImage || user.logo ? (
                      <img src={user.profileImage || user.logo} alt="Avatar" className="h-full w-full object-cover" />
                    ) : (
                      (user.name || user.companyName || user.username || 'U').charAt(0).toUpperCase()
                    )}
                  </div>
                  <span className="hidden sm:inline text-sm font-medium text-slate-700 dark:text-slate-300">
                    {user.name || user.companyName || user.username}
                  </span>
                  <ChevronDown size={14} className="text-slate-500 hidden sm:inline" />
                </button>

                {profileDropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setProfileDropdownOpen(false)}></div>
                    <div className="absolute right-0 mt-2 w-52 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 py-1.5 shadow-xl z-20 transition-all animate-slide-in">
                      <div className="px-4 py-2 border-b border-slate-150 dark:border-slate-700">
                        <p className="text-xs font-semibold text-primary-500 uppercase tracking-wider">{user.role}</p>
                        <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{user.email || user.username}</p>
                      </div>
                      
                      <Link
                        to={getDashboardLink()}
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
                      >
                        <LayoutDashboard size={16} />
                        Dashboard
                      </Link>
                      
                      {user.role !== 'Admin' && (
                        <Link
                          to={user.role === 'Student' ? '/student-profile' : '/company-profile'}
                          onClick={() => setProfileDropdownOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
                        >
                          <User size={16} />
                          My Profile
                        </Link>
                      )}
                      
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/20 text-left"
                      >
                        <LogOut size={16} />
                        Sign Out
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-3">
                <Link
                  to="/login"
                  className="text-sm font-medium text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white px-3 py-2"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="text-sm font-medium bg-primary-655 hover:bg-primary-600 dark:bg-primary-550 dark:hover:bg-primary-600 text-white px-4 py-2 rounded-xl transition-all shadow-sm"
                >
                  Register
                </Link>
              </div>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-650 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              aria-label="Toggle mobile site menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 space-y-1.5 shadow-lg animate-slide-in">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-750 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Home
          </Link>
          <Link
            to="/internships"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-750 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Internships
          </Link>
          <Link
            to="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-750 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            About
          </Link>
          <Link
            to="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-750 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Contact
          </Link>
          
          {!user && (
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center py-2 text-base font-medium text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center py-2 text-base font-medium bg-primary-655 hover:bg-primary-600 dark:bg-primary-550 text-white rounded-lg"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
