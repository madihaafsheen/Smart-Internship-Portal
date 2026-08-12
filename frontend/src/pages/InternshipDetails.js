import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { toast } from '../components/Toast';
import api from '../utils/api';
import Spinner from '../components/Spinner';
import { 
  MapPin, Briefcase, Calendar, CheckCircle2, ChevronLeft, Building, Heart, Send, AlertTriangle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const InternshipDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [internship, setInternship] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hasApplied, setHasApplied] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    fetchInternshipDetails();
  }, [id]);

  const fetchInternshipDetails = async () => {
    try {
      // Fetch details
      const res = await api.get(`/internships/${id}`);
      setInternship(res.data);

      if (user && user.role === 'Student') {
        // Check if student already applied
        const appRes = await api.get('/applications');
        const applied = appRes.data.some(app => {
          const intId = app.internshipId?._id || app.internshipId;
          return intId === id;
        });
        setHasApplied(applied);

        // Check bookmark status
        const savedKey = `saved_internships_${user._id}`;
        const savedList = JSON.parse(localStorage.getItem(savedKey) || '[]');
        setIsBookmarked(savedList.includes(id));
      }
    } catch (err) {
      toast.error(err.message || 'Error loading internship details.');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    if (!user) {
      toast.info('Please sign in as a student to apply.');
      navigate('/login');
      return;
    }

    if (user.role !== 'Student') {
      toast.error('Only students can apply for internships!');
      return;
    }

    if (!user.resume) {
      toast.warning('Please upload your resume PDF in your profile first!');
      navigate('/student-profile');
      return;
    }

    setApplying(true);
    try {
      await api.post('/applications', { internshipId: id });
      setHasApplied(true);
      toast.success('Applied successfully! Companies will review your resume.');
    } catch (err) {
      toast.error(err.message || 'Error submitting application.');
    } finally {
      setApplying(false);
    }
  };

  const toggleBookmark = () => {
    if (!user || user.role !== 'Student') {
      toast.info('Sign in as a student to bookmark listings.');
      return;
    }

    const savedKey = `saved_internships_${user._id}`;
    let list = JSON.parse(localStorage.getItem(savedKey) || '[]');
    
    if (list.includes(id)) {
      list = list.filter(item => item !== id);
      setIsBookmarked(false);
      toast.success('Removed from bookmarks');
    } else {
      list.push(id);
      setIsBookmarked(true);
      toast.success('Listing bookmarked!');
    }
    
    localStorage.setItem(savedKey, JSON.stringify(list));
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center py-20 bg-slate-50 dark:bg-darkbg-main">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!internship) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-20 bg-slate-50 dark:bg-darkbg-main text-center">
        <AlertTriangle className="h-12 w-12 text-rose-500 mb-4" />
        <h3 className="text-lg font-bold text-slate-800 dark:text-white">Internship Not Found</h3>
        <Link to="/internships" className="text-sm text-primary-600 hover:underline mt-2">Back to Catalog</Link>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-slate-50 dark:bg-darkbg-main transition-colors duration-200 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Back Link */}
        <Link
          to="/internships"
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white mb-6 transition-colors"
        >
          <ChevronLeft size={16} />
          <span>Back to Open Positions</span>
        </Link>

        {/* Content Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Detailed Content */}
          <div className="lg:col-span-2 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border p-6 sm:p-8 rounded-2xl shadow-sm space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{internship.title}</h1>
              <p className="text-sm font-semibold text-primary-655 dark:text-primary-400 mb-4">
                {internship.company?.companyName || 'Verified Corporate Partner'}
              </p>
              
              <div className="flex flex-wrap gap-4 text-xxs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider mb-6">
                <span className="flex items-center gap-1.5"><MapPin size={12} /> {internship.location} ({internship.mode})</span>
                <span className="flex items-center gap-1.5"><Briefcase size={12} /> {internship.duration}</span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={12} /> Deadline: {new Date(internship.lastDate).toLocaleDateString()}
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-6 space-y-3">
              <h3 className="font-bold text-slate-900 dark:text-white text-sm">Role & Responsibilities</h3>
              <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed whitespace-pre-line">
                {internship.description}
              </p>
            </div>

            {/* Skills */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-6 space-y-3">
              <h3 className="font-bold text-slate-900 dark:text-white text-sm font-sans">Required Skills</h3>
              <div className="flex flex-wrap gap-1.5">
                {internship.skillsRequired?.map((skill, index) => (
                  <span 
                    key={index}
                    className="text-[10px] font-bold px-3 py-1 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 rounded-lg border border-slate-150 dark:border-slate-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border p-6 rounded-2xl shadow-sm space-y-6">
              
              <div>
                <p className="text-xxs text-slate-400 dark:text-slate-500 uppercase font-semibold">Monthly Stipend</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">
                  {internship.stipend > 0 ? `₹${internship.stipend}/month` : 'Unpaid'}
                </p>
              </div>

              <div className="space-y-2">
                {user?.role === 'Company' || user?.role === 'Admin' ? (
                  <div className="p-3 bg-amber-50 dark:bg-amber-950/20 text-amber-800 dark:text-amber-300 rounded-xl text-xxs font-medium flex items-start gap-1.5">
                    <AlertTriangle size={14} className="shrink-0 mt-0.5" />
                    <span>Logged in as a recruiting partner. Student application forms are disabled.</span>
                  </div>
                ) : (
                  <>
                    <button
                      onClick={handleApply}
                      disabled={hasApplied || applying}
                      className={`w-full py-3 rounded-xl text-xs font-semibold shadow-xs transition-all flex items-center justify-center gap-2 ${
                        hasApplied
                          ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400 cursor-not-allowed border border-emerald-200 dark:border-emerald-900'
                          : 'bg-primary-600 hover:bg-primary-700 text-white'
                      }`}
                    >
                      {applying ? <Spinner size="sm" color="white" /> : (
                        <>
                          {hasApplied ? <CheckCircle2 size={16} /> : <Send size={16} />}
                          <span>{hasApplied ? 'Applied' : 'Apply Now'}</span>
                        </>
                      )}
                    </button>
                    
                    <button
                      onClick={toggleBookmark}
                      className="w-full py-3 border border-slate-250 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-2"
                    >
                      <Heart size={16} className={isBookmarked ? 'fill-rose-500 stroke-rose-500 text-rose-500' : ''} />
                      <span>{isBookmarked ? 'Bookmarked' : 'Save Listing'}</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Company Bio Mini Card */}
            {internship.company?.description && (
              <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border p-6 rounded-2xl shadow-sm space-y-4">
                <h3 className="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Building size={16} className="text-slate-400" />
                  <span>Company Profile</span>
                </h3>
                <p className="text-xxs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-4">
                  {internship.company.description}
                </p>
                {internship.company.website && (
                  <a
                    href={internship.company.website}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xxs font-bold text-primary-600 hover:underline block"
                  >
                    Visit website
                  </a>
                )}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};

export default InternshipDetails;
