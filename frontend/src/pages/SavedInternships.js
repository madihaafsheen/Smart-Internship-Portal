import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { toast } from '../components/Toast';
import api from '../utils/api';
import Spinner from '../components/Spinner';
import { Heart, MapPin, Calendar, Briefcase, ArrowRight, HeartOff } from 'lucide-react';

const SavedInternships = () => {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSavedInternships();
  }, []);

  const fetchSavedInternships = async () => {
    try {
      const userObj = JSON.parse(localStorage.getItem('user') || '{}');
      const savedKey = `saved_internships_${userObj._id}`;
      const savedIds = JSON.parse(localStorage.getItem(savedKey) || '[]');

      if (savedIds.length === 0) {
        setInternships([]);
        setLoading(false);
        return;
      }

      // Fetch all internships
      const res = await api.get('/internships');
      const filtered = res.data.filter(item => savedIds.includes(item._id));
      setInternships(filtered);
    } catch (err) {
      toast.error(err.message || 'Error loading saved internships.');
    } finally {
      setLoading(false);
    }
  };

  const removeBookmark = (id) => {
    const userObj = JSON.parse(localStorage.getItem('user') || '{}');
    const savedKey = `saved_internships_${userObj._id}`;
    let savedIds = JSON.parse(localStorage.getItem(savedKey) || '[]');
    
    savedIds = savedIds.filter(item => item !== id);
    localStorage.setItem(savedKey, JSON.stringify(savedIds));
    
    setInternships(prev => prev.filter(item => item._id !== id));
    toast.success('Removed from bookmarks');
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
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Saved Internships</h1>
          <p className="text-sm text-slate-550 dark:text-slate-400">Manage internships you have bookmarked for later</p>
        </div>

        {internships.length === 0 ? (
          <div className="p-12 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl text-center">
            <Heart className="h-12 w-12 text-slate-300 dark:text-slate-650 mx-auto mb-4" />
            <h3 className="font-semibold text-slate-700 dark:text-slate-350 mb-1">No Saved Internships</h3>
            <p className="text-xs text-slate-500 dark:text-slate-450 mb-4">Bookmarked internships will show up here.</p>
            <Link
              to="/internships"
              className="inline-flex bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold py-2.5 px-4 rounded-lg transition-all"
            >
              Search Listings
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {internships.map((item) => (
              <div 
                key={item._id}
                className="p-5 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-slate-900 dark:text-white hover:underline truncate mr-2">
                      <Link to={`/internships/${item._id}`}>{item.title}</Link>
                    </h3>
                    <button
                      onClick={() => removeBookmark(item._id)}
                      className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/25 rounded-lg shrink-0"
                      title="Remove bookmark"
                    >
                      <HeartOff size={16} />
                    </button>
                  </div>

                  <p className="text-xs text-primary-600 dark:text-primary-400 font-semibold mb-3">
                    {item.company?.companyName}
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-xxs text-slate-500 dark:text-slate-400 mb-4 font-medium uppercase tracking-wider">
                    <span className="flex items-center gap-1"><MapPin size={12} /> {item.location} ({item.mode})</span>
                    <span className="flex items-center gap-1"><Briefcase size={12} /> {item.duration}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-800 mt-2">
                  <div>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-semibold">Stipend</p>
                    <p className="text-sm font-bold text-slate-850 dark:text-slate-200">
                      {item.stipend > 0 ? `₹${item.stipend}/month` : 'Unpaid'}
                    </p>
                  </div>

                  <Link
                    to={`/internships/${item._id}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-400 hover:underline"
                  >
                    <span>View Details</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

      </main>
    </div>
  );
};

export default SavedInternships;
