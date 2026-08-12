import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowRight, Search, Briefcase, Users, Building, ShieldCheck, CheckCircle2, ChevronDown, ChevronUp, Mail, MessageSquare, Send, Award
} from 'lucide-react';
import api from '../utils/api';

const Home = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [stats, setStats] = useState({ students: 12000, companies: 620, internships: 2450 });
  const [activeFaq, setActiveFaq] = useState(null);

  // FAQ Accordion items
  const faqs = [
    {
      q: "How does the Smart Internship Portal work?",
      a: "Students register, build their profiles, upload their resume, and search listings. Companies post internships, review applicants, download resumes, and accept/reject them. Admins moderate the platform."
    },
    {
      q: "Are the internships posted here verified?",
      a: "Yes! Our administration team reviews and validates all registered companies and listings to ensure a safe and professional environment."
    },
    {
      q: "Is there any charge for applying to internships?",
      a: "No, the Smart Internship Portal is 100% free for all students to search, save, and apply to any opportunity."
    },
    {
      q: "Can companies post multiple internships?",
      a: "Absolutely. Registered companies can post as many active listings as they require and manage all candidates through their integrated dashboard."
    }
  ];

  const categories = [
    { name: "Software Development", count: 850, icon: Briefcase, color: "text-blue-500 bg-blue-50 dark:bg-blue-950/30" },
    { name: "UI/UX Design", count: 420, icon: Award, color: "text-purple-500 bg-purple-50 dark:bg-purple-950/30" },
    { name: "Product Management", count: 180, icon: Building, color: "text-indigo-500 bg-indigo-50 dark:bg-indigo-950/30" },
    { name: "Data Science", count: 310, icon: Users, color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30" }
  ];

  const testimonials = [
    {
      name: "Rohan Sharma",
      role: "Student, B.Tech CSE",
      content: "Thanks to SmartIntern, I landed a remote Full-Stack Developer internship at TechCorp Solutions. The application process was incredibly smooth!",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=60"
    },
    {
      name: "Priya Patel",
      role: "HR Lead, DesignStudio",
      content: "We hired 4 fantastic interns in less than a week. The resume downloads and candidate status management features are top-notch.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60"
    }
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate(`/internships?search=${encodeURIComponent(searchQuery)}`);
  };

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="flex-1 bg-white dark:bg-darkbg-main transition-colors duration-200">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-28 md:pt-28 md:pb-36 bg-gradient-to-br from-primary-50 via-white to-white dark:from-slate-900 dark:via-darkbg-main dark:to-darkbg-main">
        {/* Soft floating background orb */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary-200/30 dark:bg-primary-900/10 rounded-full blur-[100px] pointer-events-none animate-pulse-subtle"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-primary-100 text-primary-800 dark:bg-primary-950 dark:text-primary-300 mb-6">
            <CheckCircle2 size={12} /> Connecting Talent with Opportunity
          </span>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-sans tracking-tight text-slate-900 dark:text-white mb-6">
            Find Your Dream <span className="text-primary-600 dark:text-primary-400">Internship</span> Today
          </h1>
          
          <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-8 font-sans">
            Build your professional resume, connect with leading organizations, and kickstart your engineering and tech career with verified listings.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto p-2 bg-white dark:bg-slate-800 rounded-2xl shadow-xl dark:shadow-black/20 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row gap-2">
            <div className="flex-1 flex items-center gap-2 px-3">
              <Search className="text-slate-400 shrink-0" size={20} />
              <input
                type="text"
                placeholder="Search title, skills (React, Python), location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full py-2 bg-transparent text-slate-900 dark:text-white focus:outline-none text-sm placeholder-slate-400"
              />
            </div>
            <button
              type="submit"
              className="bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2 shrink-0 shadow-sm"
            >
              <span>Search</span>
              <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </section>

      {/* 2. Stats Section */}
      <section className="bg-slate-50 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 py-10 transition-all duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="p-4">
              <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-1">12,000+</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Active Students Registered</p>
            </div>
            <div className="p-4 border-t sm:border-t-0 sm:border-x border-slate-200 dark:border-slate-800">
              <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-1">620+</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Hiring Organizations</p>
            </div>
            <div className="p-4 border-t sm:border-t-0">
              <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-1">2,450+</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Successful Placements</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Features Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">Why Choose SmartIntern?</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-lg mx-auto">Explore the powerful features designed to make recruitment simple and efficient.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border shadow-sm hover:shadow-md transition-all">
            <div className="h-12 w-12 rounded-xl bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6">
              <Briefcase size={24} />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Advanced Filters</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
              Filter listings easily by stipend, work mode (Remote, Hybrid, Onsite), duration, and specific technical skills.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border shadow-sm hover:shadow-md transition-all">
            <div className="h-12 w-12 rounded-xl bg-purple-50 dark:bg-purple-950/30 flex items-center justify-center text-purple-600 dark:text-purple-400 mb-6">
              <Users size={24} />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Resume Uploads</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
              Students upload a single PDF resume. Companies can download and review resumes directly from their candidate review table.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border shadow-sm hover:shadow-md transition-all">
            <div className="h-12 w-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-6">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Role-Based Control</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
              Customized dashboard layouts for Students, Companies, and Administrators to organize listings and analyze records.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Internship Categories */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/50 transition-all duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Popular Categories</h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Discover internship opportunities in top trending technical sectors.</p>
            </div>
            <Link to="/internships" className="text-primary-600 dark:text-primary-400 text-sm font-semibold flex items-center gap-1 hover:underline">
              <span>View All</span> <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, i) => {
              const IconComp = cat.icon;
              return (
                <div key={i} className="p-6 rounded-2xl bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border hover:border-primary-400 dark:hover:border-primary-600 transition-all shadow-sm">
                  <div className={`h-10 w-10 rounded-lg flex items-center justify-center mb-4 ${cat.color}`}>
                    <IconComp size={20} />
                  </div>
                  <h3 className="text-md font-semibold text-slate-900 dark:text-white mb-1">{cat.name}</h3>
                  <p className="text-xs text-slate-450 dark:text-slate-400">{cat.count} open listings</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. How It Works */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">How It Works</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">Get started in three easy steps with our onboarding workflow.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          <div className="text-center relative z-10">
            <div className="h-14 w-14 rounded-2xl bg-primary-600 text-white font-bold text-lg flex items-center justify-center mx-auto mb-6 shadow-md shadow-primary-500/10">1</div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Create Account</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm px-4">Register as a Student or Company. Build your profile details.</p>
          </div>
          
          <div className="text-center relative z-10">
            <div className="h-14 w-14 rounded-2xl bg-primary-600 text-white font-bold text-lg flex items-center justify-center mx-auto mb-6 shadow-md shadow-primary-500/10">2</div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Search & Apply</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm px-4">Browse and filter internships, submit resume PDF application with one-click.</p>
          </div>

          <div className="text-center relative z-10">
            <div className="h-14 w-14 rounded-2xl bg-primary-600 text-white font-bold text-lg flex items-center justify-center mx-auto mb-6 shadow-md shadow-primary-500/10">3</div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Get Hired</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm px-4">Companies view applicants, download resumes, and accept candidates.</p>
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/50 transition-all duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">What Users Say</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Read reviews from successful students and hiring managers.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((item, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border shadow-sm flex flex-col justify-between">
                <p className="text-slate-600 dark:text-slate-300 text-sm italic mb-6">"{item.content}"</p>
                <div className="flex items-center gap-3">
                  <img src={item.avatar} alt={item.name} className="h-10 w-10 rounded-full object-cover" />
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">{item.name}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ Accordions */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">Frequently Asked Questions</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Got questions? We have answers to standard portal queries.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleFaq(i)}
                className="w-full flex justify-between items-center p-4 bg-white dark:bg-slate-900 text-left text-slate-900 dark:text-white font-medium hover:bg-slate-55 dark:hover:bg-slate-850 transition-colors"
                aria-expanded={activeFaq === i}
              >
                <span>{faq.q}</span>
                {activeFaq === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {activeFaq === i && (
                <div className="p-4 bg-slate-50 dark:bg-slate-900/40 text-slate-500 dark:text-slate-400 text-sm border-t border-slate-200 dark:border-slate-800">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 8. Contact Section */}
      <section id="contact" className="py-16 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 transition-all duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">Get in touch</span>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2 mb-4">Have Questions? Reach Out!</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
              Fill out the form and our student support desk or company verification department will get back to you within 24 hours.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary-100 text-primary-700 dark:bg-primary-950 dark:text-primary-300 flex items-center justify-center shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase">Support Email</h4>
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">support@smartintern.com</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary-100 text-primary-700 dark:bg-primary-950 dark:text-primary-300 flex items-center justify-center shrink-0">
                  <MessageSquare size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase">Interactive Help Desk</h4>
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">Mon-Fri (9:00 AM - 6:00 PM IST)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border p-6 sm:p-8 rounded-2xl shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Send a Message</h3>
            <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for contacting us! (Demo form)'); }} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-2">Name</label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-primary-500 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-2">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-primary-500 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-2">Message</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us what you need help with..."
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-primary-500 text-slate-900 dark:text-white"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <span>Send Message</span>
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
