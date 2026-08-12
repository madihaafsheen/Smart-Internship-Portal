import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { toast } from '../components/Toast';
import api from '../utils/api';
import Spinner from '../components/Spinner';
import { 
  PlusCircle, Check, X, Calendar, FileText, MapPin, Briefcase, Trash2, Award, User, Layers
} from 'lucide-react';

const CompanyDashboard = () => {
  const [internships, setInternships] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  // Form Fields for new listing
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [stipend, setStipend] = useState('');
  const [duration, setDuration] = useState('');
  const [location, setLocation] = useState('');
  const [mode, setMode] = useState('Remote');
  const [skillsRequired, setSkillsRequired] = useState('');
  const [lastDate, setLastDate] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchCompanyData();
  }, []);

  const fetchCompanyData = async () => {
    try {
      // Fetch internships
      const intRes = await api.get('/internships');
      const userObj = JSON.parse(localStorage.getItem('user') || '{}');
      
      // Filter internships by this company
      const companyInts = intRes.data.filter(item => {
        const companyId = item.company?._id || item.company;
        return companyId === userObj._id;
      });
      setInternships(companyInts);

      // Fetch applicants
      const appRes = await api.get('/applications');
      setApplicants(appRes.data);
    } catch (err) {
      toast.error(err.message || 'Error fetching company dashboard details.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateInternship = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const skillsArray = skillsRequired.split(',').map(s => s.trim()).filter(Boolean);
      const res = await api.post('/internships', {
        title,
        description,
        stipend: Number(stipend),
        duration,
        location,
        mode,
        skillsRequired: skillsArray,
        lastDate
      });

      setInternships(prev => [res.data, ...prev]);
      toast.success('Internship listing posted successfully!');
      
      // Reset form
      setTitle('');
      setDescription('');
      setStipend('');
      setDuration('');
      setLocation('');
      setSkillsRequired('');
      setLastDate('');
      setShowAddForm(false);
    } catch (err) {
      toast.error(err.message || 'Error creating internship listing.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteInternship = async (id) => {
    if (!window.confirm('Are you sure you want to delete this listing? All applications for this listing will be deleted too.')) {
      return;
    }

    try {
      await api.delete(`/internships/${id}`);
      setInternships(prev => prev.filter(item => item._id !== id));
      setApplicants(prev => prev.filter(app => app.internshipId?._id !== id));
      toast.success('Listing deleted successfully!');
    } catch (err) {
      toast.error(err.message || 'Error deleting internship listing.');
    }
  };

  const handleApplicationStatus = async (appId, newStatus) => {
    try {
      await api.put(`/applications/${appId}`, { status: newStatus });
      setApplicants(prev => prev.map(app => app._id === appId ? { ...app, status: newStatus } : app));
      toast.success(`Applicant marked as ${newStatus}!`);
    } catch (err) {
      toast.error(err.message || 'Error updating candidate status.');
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center py-20 bg-slate-50 dark:bg-darkbg-main">
        <Spinner size="lg" />
      </div>
    );
  }

  // Calculate statistics
  const totalApplicants = applicants.length;
  const pendingCount = applicants.filter(a => a.status === 'Pending').length;
  const acceptedCount = applicants.filter(a => a.status === 'Accepted').length;

  return (
    <div className="flex-1 bg-slate-50 dark:bg-darkbg-main transition-colors duration-200 flex flex-col md:flex-row">
      <Sidebar />

      <main className="flex-1 p-6 sm:p-8 max-w-6xl mx-auto w-full space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Company Dashboard</h1>
            <p className="text-sm text-slate-550 dark:text-slate-400">Post internships, manage candidates, and track analytics</p>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white py-2.5 px-4 rounded-xl text-xs font-semibold shadow-sm transition-all shrink-0 self-start sm:self-auto"
          >
            <PlusCircle size={16} />
            <span>{showAddForm ? 'View Postings' : 'Post Internship'}</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl shadow-sm flex items-center gap-3">
            <div className="h-10 w-10 bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-300 rounded-xl flex items-center justify-center shrink-0">
              <Layers size={18} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase">Active Listings</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{internships.length}</h3>
            </div>
          </div>

          <div className="p-4 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl shadow-sm flex items-center gap-3">
            <div className="h-10 w-10 bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300 rounded-xl flex items-center justify-center shrink-0">
              <User size={18} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase">Total Applicants</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{totalApplicants}</h3>
            </div>
          </div>

          <div className="p-4 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl shadow-sm flex items-center gap-3">
            <div className="h-10 w-10 bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-300 rounded-xl flex items-center justify-center shrink-0">
              <X size={18} className="rotate-45" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase">Pending Review</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{pendingCount}</h3>
            </div>
          </div>

          <div className="p-4 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl shadow-sm flex items-center gap-3">
            <div className="h-10 w-10 bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300 rounded-xl flex items-center justify-center shrink-0">
              <Check size={18} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase">Hired Interns</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{acceptedCount}</h3>
            </div>
          </div>
        </div>

        {/* Dynamic Display */}
        {showAddForm ? (
          /* Create Internship Form */
          <form onSubmit={handleCreateInternship} className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm animate-slide-in">
            <h2 className="text-md font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">
              New Internship Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-2">Internship Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Full-Stack Developer Intern"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-primary-500 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-2">Duration (e.g., 3 Months)</label>
                <input
                  type="text"
                  required
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="3 Months"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-primary-500 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-2">Monthly Stipend (INR, 0 for Unpaid)</label>
                <input
                  type="number"
                  required
                  value={stipend}
                  onChange={(e) => setStipend(e.target.value)}
                  placeholder="15000"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-primary-500 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-2">Work Mode</label>
                <select
                  value={mode}
                  onChange={(e) => setMode(e.target.value)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-primary-500 text-slate-900 dark:text-white"
                >
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Onsite">Onsite</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-2">Office Location</label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Bengaluru, India"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-primary-500 text-slate-900 dark:text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-2">Skills Required (Comma separated)</label>
                <input
                  type="text"
                  required
                  value={skillsRequired}
                  onChange={(e) => setSkillsRequired(e.target.value)}
                  placeholder="React, Node.js, MongoDB, JavaScript"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-primary-500 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-2">Application Deadline</label>
                <input
                  type="date"
                  required
                  value={lastDate}
                  onChange={(e) => setLastDate(e.target.value)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-primary-500 text-slate-900 dark:text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-2">Job Description</label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Write roles, responsibilities, and qualifications required..."
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-primary-500 text-slate-900 dark:text-white"
                ></textarea>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white font-semibold py-3 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 mt-4"
            >
              {submitting ? <Spinner size="sm" color="white" /> : 'Post Listing'}
            </button>
          </form>
        ) : (
          /* Dashboard Content: Postings & Applicants Split */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Active Postings List */}
            <div className="lg:col-span-1 space-y-4">
              <h2 className="text-md font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">
                Active Listings ({internships.length})
              </h2>

              {internships.length === 0 ? (
                <div className="p-6 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl text-center">
                  <Briefcase className="h-10 w-10 text-slate-350 dark:text-slate-650 mx-auto mb-3" />
                  <p className="text-xs text-slate-500 dark:text-slate-400">No active postings yet.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {internships.map(item => (
                    <div 
                      key={item._id}
                      className="p-4 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-xl shadow-xs flex items-center justify-between"
                    >
                      <div className="min-w-0 flex-1">
                        <h4 className="font-semibold text-slate-900 dark:text-white truncate text-sm">
                          {item.title}
                        </h4>
                        <p className="text-[10px] text-slate-450 dark:text-slate-500 uppercase tracking-wide font-medium mt-0.5">
                          {item.mode} &bull; {item.duration}
                        </p>
                      </div>
                      
                      <button
                        onClick={() => handleDeleteInternship(item._id)}
                        className="p-1.5 text-rose-650 hover:bg-rose-50 dark:hover:bg-rose-950/25 rounded-lg shrink-0"
                        title="Delete listing"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Applicant Review Board */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-md font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">
                Candidates Review Board ({applicants.length})
              </h2>

              {applicants.length === 0 ? (
                <div className="p-8 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl text-center">
                  <User className="h-12 w-12 text-slate-300 dark:text-slate-650 mx-auto mb-4" />
                  <h3 className="font-semibold text-slate-700 dark:text-slate-350 mb-1">No Applicants Yet</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-450">Applications will appear here when students apply.</p>
                </div>
              ) : (
                <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">
                          <th className="p-3">Candidate</th>
                          <th className="p-3">Applied Position</th>
                          <th className="p-3">Resume</th>
                          <th className="p-3">Status</th>
                          <th className="p-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                        {applicants.map((app) => (
                          <tr key={app._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                            <td className="p-3">
                              <p className="font-semibold text-slate-900 dark:text-white">{app.studentId?.name}</p>
                              <p className="text-[10px] text-slate-450 dark:text-slate-500">{app.studentId?.college || 'N/A'}</p>
                            </td>
                            <td className="p-3">
                              <p className="font-medium">{app.internshipId?.title}</p>
                              <p className="text-[10px] text-slate-450 dark:text-slate-500">
                                Applied: {new Date(app.appliedDate).toLocaleDateString()}
                              </p>
                            </td>
                            <td className="p-3">
                              {app.studentId?.resume ? (
                                <a
                                  href={app.studentId.resume}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1.5 font-bold text-primary-600 dark:text-primary-400 hover:underline"
                                >
                                  <FileText size={14} />
                                  <span>PDF</span>
                                </a>
                              ) : (
                                <span className="text-slate-400">Missing</span>
                              )}
                            </td>
                            <td className="p-3">
                              <span className={`inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                                app.status === 'Accepted'
                                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
                                  : app.status === 'Rejected'
                                  ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/20 dark:text-rose-450'
                                  : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-450'
                              }`}>
                                {app.status}
                              </span>
                            </td>
                            <td className="p-3 text-right">
                              {app.status === 'Pending' ? (
                                <div className="flex justify-end gap-1.5">
                                  <button
                                    onClick={() => handleApplicationStatus(app._id, 'Accepted')}
                                    className="p-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:hover:bg-emerald-900/40 rounded-lg"
                                    title="Accept candidate"
                                  >
                                    <Check size={14} />
                                  </button>
                                  <button
                                    onClick={() => handleApplicationStatus(app._id, 'Rejected')}
                                    className="p-1 bg-rose-50 hover:bg-rose-100 text-rose-700 dark:bg-rose-950/20 dark:hover:bg-rose-900/20 rounded-lg"
                                    title="Reject candidate"
                                  >
                                    <X size={14} />
                                  </button>
                                </div>
                              ) : (
                                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase">Reviewed</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default CompanyDashboard;
