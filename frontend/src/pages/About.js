import React from 'react';
import { Link } from 'react-router-dom';
import { Target, Eye, Users2 } from 'lucide-react';

const About = () => {
  return (
    <div className="flex-1 bg-white dark:bg-darkbg-main transition-colors duration-200 py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">About SmartIntern</h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-base">
            Bridging the gap between academic theory and real-world industrial practice through clean digital connections.
          </p>
        </div>

        {/* Section: Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border text-center">
            <div className="h-12 w-12 rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 flex items-center justify-center mx-auto mb-4">
              <Target size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Our Mission</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              To empower final-year engineering students by providing easy access to premium, verified, and career-oriented internship opportunities.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border text-center">
            <div className="h-12 w-12 rounded-xl bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 flex items-center justify-center mx-auto mb-4">
              <Eye size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Our Vision</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              To become the most trusted and user-friendly university-to-corporate recruitment channel globally, offering zero-cost applications.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border text-center">
            <div className="h-12 w-12 rounded-xl bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300 flex items-center justify-center mx-auto mb-4">
              <Users2 size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Who We Serve</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Engineering students looking for industrial training, startup recruiters seeking active developers, and college administration.
            </p>
          </div>
        </div>

        {/* Content Section */}
        <div className="bg-slate-50 dark:bg-darkbg-card border border-slate-200 dark:border-darkbg-border p-8 rounded-2xl">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Our Technology Philosophy</h2>
          <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed mb-4">
            We believe that recruitment portals shouldn't be cluttered or difficult to navigate. That's why we've built the Smart Internship Portal with a modern MERN stack, featuring reactive filters, JWT authentication guards, dynamic dashboard tracking, and a zero-dependency file database fallback.
          </p>
          <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed">
            This project follows strict MVC architecture on the backend, structured routing rules, clean component separation in React, and class-based theme layouts for full dark-mode compatibility. It is perfectly optimized for mini-projects, engineering portfolios, and production deployment alike.
          </p>
          <div className="mt-8 flex justify-center">
            <Link to="/internships" className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow-sm">
              Explore Available Internships
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
