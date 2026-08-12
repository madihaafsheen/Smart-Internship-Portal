import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { toast } from '../components/Toast';
import api from '../utils/api';
import Spinner from '../components/Spinner';
import { Search, MapPin, Briefcase, Calendar, Heart, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const InternshipListing = () => {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters State
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [location, setLocation] = useState('');
  const [mode, setMode] = useState('All');
  const [minStipend, setMinStipend] = useState('');
  const [skills, setSkills] = useState('');
  const [savedIds, setSavedIds] = useState([]);

  useEffect(() => {
    fetchInternships();
    loadSavedIds();
  }, [searchParams]);

  const loadSavedIds = () => {
    if (user && user.role === 'Student') {
      const savedKey = `saved_internships_${user._id}`;
      const list = JSON.parse(localStorage.getItem(savedKey) || '[]');
      setSavedIds(list);
    }
  };

  const fetchInternships = async () => {
    setLoading(true);
    try {
      // Build query string matching url queries
      const params = new URLSearchParams();
      
      const querySearch = searchParams.get('search');
      if (querySearch) params.append('search', querySearch);
      if (location) params.append('location', location);
      if (mode && mode !== 'All') params.append('mode', mode);
      if (minStipend) params.append('minStipend', minStipend);
      if (skills) params.append('skills', skills);

      const res = await api.get(`/internships?${params.toString()}`);
      setInternships(res.data);
    } catch (err) {
      toast.error(err.message || 'Error loading internship list.');
    } finally {
      setLoading(false);
    }
  };

  const handleApplyFilters = (e) => {
    e.preventDefault();
    // Update Search Params
    const newParams = {};
    if (search) newParams.search = search;
    setSearchParams(newParams);
    fetchInternships();
  };

  const handleClearFilters = () => {
    setSearch('');
    setLocation('');
    setMode('All');
    setMinStipend('');
    setSkills('');
    setSearchParams({});
  };

  const toggleBookmark = (id) => {
    if (!user || user.role !== 'Student') {
      toast.info('Sign in as a Student to bookmark internships.');
      return;
    }

    const savedKey = `saved_internships_${user._id}`;
    let list = JSON.parse(localStorage.getItem(savedKey) || '[]');
    
    if (list.includes(id)) {
      list = list.filter(item => item !== id);
      toast.success('Removed from bookmarks');
    } else {
      list.push(id);
      toast.success('Added to bookmarks!');
    }
    
    localStorage.setItem(savedKey, JSON.stringify(list));
    setSavedIds(list);
  };

  return (
    <div className="flex-1 bg-slate-50 dark:bg-darkbg-main transition-colors duration-200 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Explore Internships</h1>
          <p className="text-sm text-slate-550 dark:text-slate-400">Discover and apply to technical roles matching your skills</p>
        </div>

        {/* Layout split */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Filters Sidebar */}
          <div className="lg:col-span-1 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border p-5 rounded-2xl shadow-sm h-fit space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 pb-2">
              Advanced Filters
            </h3>
            
            <form onSubmit={handleApplyFilters} className="space-y-4">
              <div>
                <label className="block text-xxs font-bold text-slate-400 uppercase mb-2">Search Keyword</label>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="React, Django, Company..."
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:outline-none focus:border-primary-500 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xxs font-bold text-slate-400 uppercase mb-2">Location</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Bengaluru, Remote..."
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:outline-none focus:border-primary-500 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xxs font-bold text-slate-400 uppercase mb-2">Work Mode</label>
                <select
                  value={mode}
                  onChange={(e) => setMode(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:outline-none focus:border-primary-500 text-slate-900 dark:text-white"
                >
                  <option value="All">All Modes</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Onsite">Onsite</option>
                </select>
              </div>

              <div>
                <label className="block text-xxs font-bold text-slate-400 uppercase mb-2">Min Monthly Stipend (₹)</label>
                <input
                  type="number"
                  value={minStipend}
                  onChange={(e) => setMinStipend(e.target.value)}
                  placeholder="10000"
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:outline-none focus:border-primary-500 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xxs font-bold text-slate-400 uppercase mb-2">Specific Skills (Comma split)</label>
                <input
                  type="text"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="React, CSS"
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:outline-none focus:border-primary-500 text-slate-900 dark:text-white"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="flex-1 py-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl transition-all"
                >
                  Clear
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold rounded-xl transition-all shadow-sm"
                >
                  Apply
                </button>
              </div>
            </form>
          </div>

          {/* Listings Results */}
          <div className="lg:col-span-3 space-y-4">
            {loading ? (
              <div className="py-20 flex items-center justify-center bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl">
                <Spinner size="lg" />
              </div>
            ) : internships.length === 0 ? (
              <div className="p-12 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl text-center shadow-sm">
                <Briefcase className="h-12 w-12 text-slate-300 dark:text-slate-650 mx-auto mb-4" />
                <h3 className="font-semibold text-slate-700 dark:text-slate-350 mb-1">No Internships Found</h3>
                <p className="text-xs text-slate-500 dark:text-slate-450 mb-4">Try relaxing your advanced filter settings.</p>
                <button
                  onClick={handleClearFilters}
                  className="bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold py-2 px-4 rounded-lg transition-all"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {internships.map((item) => (
                  <div 
                    key={item._id}
                    className="p-6 bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row gap-4 justify-between"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start md:block">
                        <h3 className="font-bold text-base text-slate-900 dark:text-white hover:underline truncate mr-2 md:mr-0">
                          <Link to={`/internships/${item._id}`}>{item.title}</Link>
                        </h3>
                        
                        {/* Bookmark Button mobile only */}
                        <button
                          onClick={() => toggleBookmark(item._id)}
                          className="md:hidden p-2 text-slate-400 hover:text-slate-650 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl"
                        >
                          <Heart size={18} className={savedIds.includes(item._id) ? 'fill-rose-500 stroke-rose-500' : ''} />
                        </button>
                      </div>

                      <p className="text-xs font-semibold text-primary-600 dark:text-primary-450 mt-1 mb-3">
                        {item.company?.companyName || 'Verified Corporate Partner'}
                      </p>

                      <div className="flex flex-wrap gap-4 text-[10px] text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider mb-4">
                        <span className="flex items-center gap-1"><MapPin size={12} /> {item.location} ({item.mode})</span>
                        <span className="flex items-center gap-1"><Briefcase size={12} /> {item.duration}</span>
                        <span className="flex items-center gap-1">
                          <Calendar size={12} /> Deadline: {new Date(item.lastDate).toLocaleDateString()}
                        </span>
                      </div>

                      {/* Required skills tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {item.skillsRequired?.map((skill, index) => (
                          <span 
                            key={index}
                            className="text-[9px] font-bold px-2 py-0.5 roundedbg-slate-100 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex md:flex-col justify-between items-end shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800">
                      <div className="hidden md:flex gap-1.5 self-end mb-4">
                        <button
                          onClick={() => toggleBookmark(item._id)}
                          className="p-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all"
                        >
                          <Heart size={16} className={savedIds.includes(item._id) ? 'fill-rose-500 stroke-rose-500 text-rose-500' : 'text-slate-400'} />
                        </button>
                      </div>
                      
                      <div className="text-left md:text-right">
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-semibold">Monthly Stipend</p>
                        <p className="text-md font-bold text-slate-900 dark:text-white">
                          {item.stipend > 0 ? `₹${item.stipend}` : 'Unpaid'}
                        </p>
                      </div>

                      <Link
                        to={`/internships/${item._id}`}
                        className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 px-4 rounded-xl text-xs transition-all shadow-xs flex items-center gap-1.5"
                      >
                        <span>Details</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};

export default InternshipListing;
