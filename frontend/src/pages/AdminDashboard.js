import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { toast } from '../components/Toast';
import api from '../utils/api';
import Spinner from '../components/Spinner';
import { 
  Users, Building, Briefcase, Send, Trash2, Calendar, FileText, LayoutDashboard, ShieldAlert
} from 'lucide-react';

const AdminDashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [students, setStudents] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('students'); // 'students', 'companies', 'internships'

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      // Fetch analytics
      const statsRes = await api.get('/analytics');
      setAnalytics(statsRes.data);

      // Fetch students list
      const stdRes = await api.get('/students');
      setStudents(stdRes.data);

      // Fetch companies list
      const comRes = await api.get('/companies');
      setCompanies(comRes.data);

      // Fetch internships list
      const intRes = await api.get('/internships');
      setInternships(intRes.data);
    } catch (err) {
      toast.error(err.message || 'Error loading administrator dashboard details.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (id, role) => {
    if (!window.confirm(`Are you sure you want to delete this ${role}? All related data and applications will be deleted permanently.`)) {
      return;
    }

    try {
      await api.delete(`/users/${id}`);
      toast.success('Account moderated and deleted successfully!');
      
      if (role === 'Student') {
        setStudents(prev => prev.filter(item => item._id !== id));
      } else {
        setCompanies(prev => prev.filter(item => item._id !== id));
        // Refresh internships since company listings are cascaded
        const intRes = await api.get('/internships');
        setInternships(intRes.data);
      }
      
      // Refresh statistics
      const statsRes = await api.get('/analytics');
      setAnalytics(statsRes.data);
    } catch (err) {
      toast.error(err.message || 'Error deleting account.');
    }
  };

  const handleDeleteInternship = async (id) => {
    if (!window.confirm('Are you sure you want to delete this internship posting?')) {
      return;
    }

    try {
      await api.delete(`/internships/${id}`);
      setInternships(prev => prev.filter(item => item._id !== id));
      toast.success('Internship listing moderated and removed!');
      
      // Refresh stats
      const statsRes = await api.get('/analytics');
      setAnalytics(statsRes.data);
    } catch (err) {
      toast.error(err.message || 'Error deleting listing.');
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center py-20 bg-slate-50 dark:bg-darkbg-main">
        <Spinner size="lg" />
      </div>
    );
  }

  const counts = analytics?.counts || { students: 0, companies: 0, internships: 0, applications: 0 };
  const appStats = analytics?.applicationStats || { pending: 0, accepted: 0, rejected: 0 };
  const modes = analytics?.modes || { Remote: 0, Hybrid: 0, Onsite: 0 };

  // Helper values for simple charts
  const totalApps = appStats.pending + appStats.accepted + appStats.rejected || 1;
  const pendingPercent = Math.round((appStats.pending / totalApps) * 100);
  const acceptedPercent = Math.round((appStats.accepted / totalApps) * 100);
  const rejectedPercent = Math.round((appStats.rejected / totalApps) * 100);

  return (
    <div className="flex-1 bg-slate-50 dark:bg-darkbg-main transition-colors duration-200 flex flex-col md:flex-row">
      <Sidebar />

      <main className="flex-1 p-6 sm:p-8 max-w-6xl mx-auto w-full space-y-8">
        
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldAlert className="text-primary-600" />
            <span>Control Center</span>
          </h1>
          <p className="text-sm text-slate-550 dark:text-slate-400">Moderate platform users, evaluate applications, and verify data</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl shadow-sm flex items-center gap-3">
            <div className="h-10 w-10 bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-300 rounded-xl flex items-center justify-center shrink-0">
              <Users size={18} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-450 dark:text-slate-500 uppercase">Students</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{counts.students}</h3>
            </div>
          </div>

          <div className="p-4 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl shadow-sm flex items-center gap-3">
            <div className="h-10 w-10 bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300 rounded-xl flex items-center justify-center shrink-0">
              <Building size={18} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-450 dark:text-slate-500 uppercase">Companies</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{counts.companies}</h3>
            </div>
          </div>

          <div className="p-4 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl shadow-sm flex items-center gap-3">
            <div className="h-10 w-10 bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-300 rounded-xl flex items-center justify-center shrink-0">
              <Briefcase size={18} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-450 dark:text-slate-500 uppercase">Internships</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{counts.internships}</h3>
            </div>
          </div>

          <div className="p-4 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl shadow-sm flex items-center gap-3">
            <div className="h-10 w-10 bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300 rounded-xl flex items-center justify-center shrink-0">
              <Send size={18} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-450 dark:text-slate-500 uppercase">Applications</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{counts.applications}</h3>
            </div>
          </div>
        </div>

        {/* Analytics Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Applications Chart */}
          <div className="p-6 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Application Pipeline Status</h3>
            <div className="space-y-3 pt-2">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-550 dark:text-slate-400 mb-1">
                  <span>Accepted ({appStats.accepted})</span>
                  <span>{acceptedPercent}%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-900 rounded-full h-2">
                  <div className="bg-emerald-500 h-2 rounded-full" style={{ width: `${acceptedPercent}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-550 dark:text-slate-400 mb-1">
                  <span>Pending ({appStats.pending})</span>
                  <span>{pendingPercent}%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-900 rounded-full h-2">
                  <div className="bg-amber-500 h-2 rounded-full" style={{ width: `${pendingPercent}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-550 dark:text-slate-400 mb-1">
                  <span>Rejected ({appStats.rejected})</span>
                  <span>{rejectedPercent}%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-900 rounded-full h-2">
                  <div className="bg-rose-500 h-2 rounded-full" style={{ width: `${rejectedPercent}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Mode Breakdown */}
          <div className="p-6 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Work Mode Breakdown</h3>
            <div className="flex items-center justify-around h-full py-4">
              <div className="text-center">
                <p className="text-2xl font-black text-blue-600 dark:text-blue-400">{modes.Remote}</p>
                <p className="text-xxs font-bold uppercase tracking-wider text-slate-400 mt-1">Remote</p>
              </div>
              <div className="text-center border-x border-slate-100 dark:border-slate-800 px-8">
                <p className="text-2xl font-black text-indigo-600 dark:text-indigo-400">{modes.Hybrid}</p>
                <p className="text-xxs font-bold uppercase tracking-wider text-slate-400 mt-1">Hybrid</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-black text-purple-600 dark:text-purple-400">{modes.Onsite}</p>
                <p className="text-xxs font-bold uppercase tracking-wider text-slate-400 mt-1">Onsite</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Selectors */}
        <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl shadow-sm overflow-hidden">
          <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 p-2">
            {[
              { id: 'students', label: 'Students List', count: students.length },
              { id: 'companies', label: 'Companies List', count: companies.length },
              { id: 'internships', label: 'Moderate Postings', count: internships.length }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-4 text-xs font-semibold rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-white dark:bg-slate-800 text-primary-600 dark:text-primary-400 shadow-xs border border-slate-200/50 dark:border-slate-700/50'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>

          <div className="p-4">
            {/* 1. Students Table */}
            {activeTab === 'students' && (
              students.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-450 p-4 text-center">No students registered yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase tracking-wider font-semibold">
                        <th className="p-3">Name</th>
                        <th className="p-3">Email</th>
                        <th className="p-3">College & Degree</th>
                        <th className="p-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-350">
                      {students.map(std => (
                        <tr key={std._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                          <td className="p-3 font-semibold text-slate-900 dark:text-white">{std.name}</td>
                          <td className="p-3 font-medium">{std.email}</td>
                          <td className="p-3">
                            <p className="font-medium">{std.college || 'N/A'}</p>
                            <p className="text-[10px] text-slate-400">{std.degree}</p>
                          </td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => handleDeleteUser(std._id, 'Student')}
                              className="p-1.5 text-rose-650 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg"
                              title="Delete Student"
                            >
                              <Trash2 size={15} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            )}

            {/* 2. Companies Table */}
            {activeTab === 'companies' && (
              companies.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-450 p-4 text-center">No companies registered yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase tracking-wider font-semibold">
                        <th className="p-3">Company</th>
                        <th className="p-3">Email</th>
                        <th className="p-3">Website & Location</th>
                        <th className="p-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-350">
                      {companies.map(com => (
                        <tr key={com._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                          <td className="p-3 font-semibold text-slate-900 dark:text-white">{com.companyName}</td>
                          <td className="p-3 font-medium">{com.email}</td>
                          <td className="p-3">
                            <p className="font-medium text-primary-600 dark:text-primary-450">{com.website || 'N/A'}</p>
                            <p className="text-[10px] text-slate-400">{com.location}</p>
                          </td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => handleDeleteUser(com._id, 'Company')}
                              className="p-1.5 text-rose-650 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg"
                              title="Delete Company"
                            >
                              <Trash2 size={15} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            )}

            {/* 3. Moderate Postings */}
            {activeTab === 'internships' && (
              internships.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-450 p-4 text-center">No internships posted yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase tracking-wider font-semibold">
                        <th className="p-3">Internship Title</th>
                        <th className="p-3">Company</th>
                        <th className="p-3">Location & Mode</th>
                        <th className="p-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-355">
                      {internships.map(item => (
                        <tr key={item._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                          <td className="p-3 font-semibold text-slate-900 dark:text-white">{item.title}</td>
                          <td className="p-3 font-medium">{item.company?.companyName || 'N/A'}</td>
                          <td className="p-3 font-medium">
                            {item.location} &bull; {item.mode}
                          </td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => handleDeleteInternship(item._id)}
                              className="p-1.5 text-rose-650 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg"
                              title="Moderate and Delete listing"
                            >
                              <Trash2 size={15} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            )}
          </div>
        </div>

      </main>
    </div>
  );
};

export default AdminDashboard;
