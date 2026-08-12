import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from '../components/Toast';
import api from '../utils/api';
import Spinner from '../components/Spinner';
import { 
  Send, Heart, CheckCircle2, XCircle, AlertCircle, Calendar, ArrowRight, BookOpen
} from 'lucide-react';

const StudentDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch applications
      const res = await api.get('/applications');
      setApplications(res.data);

      // Load saved internships count
      const userObj = JSON.parse(localStorage.getItem('user') || '{}');
      const savedKey = `saved_internships_${userObj._id}`;
      const savedList = JSON.parse(localStorage.getItem(savedKey) || '[]');
      setSavedCount(savedList.length);
    } catch (err) {
      toast.error(err.message || 'Error loading dashboard details.');
    } finally {
      setLoading(false);
    }
  };

  // Calculate status counts
  const pendingCount = applications.filter(a => a.status === 'Pending').length;
  const acceptedCount = applications.filter(a => a.status === 'Accepted').length;
  const rejectedCount = applications.filter(a => a.status === 'Rejected').length;

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center py-20 bg-slate-50 dark:bg-darkbg-main">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="flex-1 bg-slate-50 dark:bg-darkbg-main transition-colors duration-200 flex flex-col md:flex-row">
      <Sidebar />

      <main className="flex-1 p-6 sm:p-8 max-w-5xl mx-auto w-full">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Student Dashboard</h1>
            <p className="text-sm text-slate-550 dark:text-slate-400">Track and manage your internship applications</p>
          </div>
          <Link
            to="/internships"
            className="text-xs sm:text-sm font-semibold text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1.5"
          >
            <span>Search Internships</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Counts Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-4 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl shadow-sm flex items-center gap-3">
            <div className="h-10 w-10 bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-300 rounded-xl flex items-center justify-center shrink-0">
              <Send size={18} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase">Applied</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{applications.length}</h3>
            </div>
          </div>

          <div className="p-4 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl shadow-sm flex items-center gap-3">
            <div className="h-10 w-10 bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-300 rounded-xl flex items-center justify-center shrink-0">
              <AlertCircle size={18} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase">Pending</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{pendingCount}</h3>
            </div>
          </div>

          <div className="p-4 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl shadow-sm flex items-center gap-3">
            <div className="h-10 w-10 bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300 rounded-xl flex items-center justify-center shrink-0">
              <CheckCircle2 size={18} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase">Accepted</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{acceptedCount}</h3>
            </div>
          </div>

          <div className="p-4 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl shadow-sm flex items-center gap-3">
            <div className="h-10 w-10 bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400 rounded-xl flex items-center justify-center shrink-0">
              <Heart size={18} className="fill-rose-500 stroke-rose-500" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase">Bookmarked</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{savedCount}</h3>
            </div>
          </div>
        </div>

        {/* Split Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Applications list */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-md font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">
              Recent Applications
            </h2>

            {applications.length === 0 ? (
              <div className="p-8 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl text-center">
                <BookOpen className="h-12 w-12 text-slate-300 dark:text-slate-650 mx-auto mb-4" />
                <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-1">No Applications Yet</h3>
                <p className="text-xs text-slate-500 dark:text-slate-450 mb-4">You haven't submitted any internship applications.</p>
                <Link
                  to="/internships"
                  className="inline-flex bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold py-2 px-4 rounded-lg transition-all"
                >
                  Explore Listings
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {applications.slice(0, 4).map((app) => (
                  <div 
                    key={app._id}
                    className="p-5 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl shadow-sm flex items-start sm:items-center justify-between flex-col sm:flex-row gap-4"
                  >
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white mb-1 hover:underline">
                        <Link to={`/internships/${app.internshipId?._id}`}>{app.internshipId?.title}</Link>
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 sm:mb-0">
                        {app.internshipId?.company?.companyName} &bull; {app.internshipId?.location} ({app.internshipId?.mode})
                      </p>
                    </div>

                    <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
                      <span className="text-xs text-slate-450 dark:text-slate-500 flex items-center gap-1.5 font-medium">
                        <Calendar size={14} />
                        {new Date(app.appliedDate).toLocaleDateString()}
                      </span>
                      
                      <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                        app.status === 'Accepted'
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-450'
                          : app.status === 'Rejected'
                          ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/20 dark:text-rose-400'
                          : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-450'
                      }`}>
                        {app.status}
                      </span>
                    </div>
                  </div>
                ))}

                {applications.length > 4 && (
                  <Link
                    to="/applied-internships"
                    className="block text-center text-sm font-semibold text-primary-600 dark:text-primary-400 hover:underline py-2"
                  >
                    View All {applications.length} Applications
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Quick tips panel */}
          <div className="space-y-4">
            <h2 className="text-md font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">
              Profile Insights
            </h2>

            <div className="p-6 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Improve Placement Success</h3>
              
              <ul className="space-y-3.5 text-xs text-slate-550 dark:text-slate-400 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary-655 mt-1.5 shrink-0"></span>
                  <span><strong>Update Skills Tags:</strong> Enter key technology skills in your profile so companies can easily find you.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary-655 mt-1.5 shrink-0"></span>
                  <span><strong>Upload PDF Resume:</strong> Always attach a comprehensive, error-free resume in PDF format.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary-655 mt-1.5 shrink-0"></span>
                  <span><strong>Custom Avatar:</strong> Add a clean profile image to improve visual account verification.</span>
                </li>
              </ul>
              
              <Link
                to="/student-profile"
                className="w-full mt-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-350 py-3 rounded-xl text-xs font-semibold transition-all text-center block"
              >
                Complete Profile
              </Link>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
};

export default StudentDashboard;
