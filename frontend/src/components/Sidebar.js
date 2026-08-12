import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, User, Heart, Send, PlusCircle, Briefcase, Users, LogOut, ShieldAlert
} from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const studentLinks = [
    { path: '/student-dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/student-profile', label: 'My Profile', icon: User },
    { path: '/saved-internships', label: 'Saved Internships', icon: Heart },
    { path: '/applied-internships', label: 'Applied Internships', icon: Send },
  ];

  const companyLinks = [
    { path: '/company-dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/company-profile', label: 'Company Profile', icon: User },
  ];

  const adminLinks = [
    { path: '/admin-dashboard', label: 'Control Center', icon: ShieldAlert },
  ];

  const getLinks = () => {
    if (user.role === 'Student') return studentLinks;
    if (user.role === 'Company') return companyLinks;
    if (user.role === 'Admin') return adminLinks;
    return [];
  };

  const links = getLinks();

  return (
    <div className="w-full md:w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col min-h-[calc(100vh-4rem)] p-4 shrink-0 transition-colors duration-200">
      <div className="space-y-1 flex-1">
        <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-3 mb-3">
          Navigation
        </p>
        
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-950/40 dark:text-primary-400 shadow-sm border border-primary-100 dark:border-primary-900/50'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white border border-transparent'
                }`
              }
            >
              <Icon size={18} />
              <span>{link.label}</span>
            </NavLink>
          );
        })}
      </div>

      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 mt-6">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/20 transition-all text-left"
        >
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
