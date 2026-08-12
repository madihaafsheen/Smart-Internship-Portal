import React, { useState, useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

// Toast helper dispatcher
const showToastEvent = (message, type = 'success') => {
  window.dispatchEvent(new CustomEvent('toast-notify', {
    detail: { id: Date.now() + Math.random(), message, type }
  }));
};

export const toast = {
  success: (msg) => showToastEvent(msg, 'success'),
  error: (msg) => showToastEvent(msg, 'error'),
  info: (msg) => showToastEvent(msg, 'info')
};

export const ToastContainer = () => {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const handleNotification = (e) => {
      const { id, message, type } = e.detail;
      setToasts((prev) => [...prev, { id, message, type }]);

      // Auto dismiss after 4 seconds
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    };

    window.addEventListener('toast-notify', handleNotification);
    return () => {
      window.removeEventListener('toast-notify', handleNotification);
    };
  }, []);

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full">
      {toasts.map((item) => (
        <div
          key={item.id}
          className={`flex items-center gap-3 p-4 rounded-xl shadow-lg border transform transition-all duration-300 animate-slide-in ${
            item.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950 dark:border-emerald-900 dark:text-emerald-300'
              : item.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950 dark:border-rose-900 dark:text-rose-300'
              : 'bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-950 dark:border-blue-900 dark:text-blue-300'
          }`}
        >
          {item.type === 'success' && <CheckCircle2 className="h-5 w-5 shrink-0" />}
          {item.type === 'error' && <AlertCircle className="h-5 w-5 shrink-0" />}
          {item.type === 'info' && <Info className="h-5 w-5 shrink-0" />}
          
          <p className="text-sm font-medium flex-1">{item.message}</p>
          
          <button
            onClick={() => removeToast(item.id)}
            className="p-1 hover:bg-black/5 dark:hover:bg-white/5 rounded-full"
            aria-label="Close notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
