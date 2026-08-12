import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="flex-1 bg-white dark:bg-darkbg-main transition-colors duration-200 flex items-center justify-center py-20 px-4">
      <div className="text-center max-w-md">
        <div className="h-16 w-16 bg-rose-100 text-rose-650 dark:bg-rose-950/30 dark:text-rose-450 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-float">
          <ShieldAlert size={36} />
        </div>
        
        <h1 className="text-6xl font-black text-slate-900 dark:text-white mb-2">404</h1>
        <h2 className="text-xl font-bold text-slate-700 dark:text-slate-350 mb-4">Page Not Found</h2>
        
        <p className="text-sm text-slate-500 dark:text-slate-450 mb-8">
          The link you followed may be broken, or the page may have been deleted or moved by administration.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 px-6 rounded-xl transition-all shadow-sm"
        >
          <Home size={16} />
          <span>Return Home</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
