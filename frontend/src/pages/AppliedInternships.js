import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from '../components/Toast';
import api from '../utils/api';
import Spinner from '../components/Spinner';
import { Send, MapPin, Calendar, Briefcase, FileText } from 'lucide-react';

const AppliedInternships = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await api.get('/applications');
      setApplications(res.data);
    } catch (err) {
      toast.error(err.message || 'Error loading applied internships.');
    } finally {
      setLoading(false);
    }
  };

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
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Applied Internships</h1>
          <p className="text-sm text-slate-550 dark:text-slate-400">View and track all the internships you have applied for</p>
        </div>

        {applications.length === 0 ? (
          <div className="p-12 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl text-center">
            <Send className="h-12 w-12 text-slate-300 dark:text-slate-650 mx-auto mb-4" />
            <h3 className="font-semibold text-slate-700 dark:text-slate-350 mb-1">No Applications Submitted</h3>
            <p className="text-xs text-slate-500 dark:text-slate-450 mb-4">Your submitted applications will show up here.</p>
            <Link
              to="/internships"
              className="inline-flex bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold py-2.5 px-4 rounded-lg transition-all"
            >
              Browse Open Positions
            </Link>
          </div>
        ) : (
          <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-semibold text-xs uppercase tracking-wider">
                    <th className="p-4">Internship</th>
                    <th className="p-4">Company</th>
                    <th className="p-4">Applied Date</th>
                    <th className="p-4">Stipend</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  {applications.map((app) => (
                    <tr key={app._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="p-4">
                        <Link to={`/internships/${app.internshipId?._id}`} className="font-semibold text-slate-900 dark:text-white hover:underline">
                          {app.internshipId?.title || 'Unknown Title'}
                        </Link>
                        <div className="text-xxs text-slate-450 dark:text-slate-500 mt-1 font-medium">
                          {app.internshipId?.location} &bull; {app.internshipId?.mode}
                        </div>
                      </td>
                      <td className="p-4 font-medium">{app.internshipId?.company?.companyName || 'N/A'}</td>
                      <td className="p-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                        {new Date(app.appliedDate).toLocaleDateString()}
                      </td>
                      <td className="p-4 font-semibold text-xs">
                        {app.internshipId?.stipend > 0 ? `₹${app.internshipId?.stipend}/mo` : 'Unpaid'}
                      </td>
                      <td className="p-4">
                        <span className={`inline-block text-xxs font-bold px-2.5 py-1 rounded-full ${
                          app.status === 'Accepted'
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
                            : app.status === 'Rejected'
                            ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/20 dark:text-rose-400'
                            : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-450'
                        }`}>
                          {app.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default AppliedInternships;
