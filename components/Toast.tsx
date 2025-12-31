import React, { useEffect } from 'react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type = 'info', duration = 3000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const colors = {
    success: 'bg-emerald-500 border-emerald-400',
    error: 'bg-rose-500 border-rose-400',
    info: 'bg-sky-500 border-sky-400',
    warning: 'bg-amber-500 border-amber-400'
  };

  const icons = {
    success: '✅',
    error: '❌',
    info: 'ℹ️',
    warning: '⚠️'
  };

  return (
    <div className={`fixed top-24 right-6 z-[200] glass-card px-6 py-4 rounded-2xl border-2 ${colors[type]} shadow-2xl animate-in slide-in-from-right-5 duration-300 flex items-center gap-3 min-w-[300px] max-w-md`}>
      <span className="text-2xl">{icons[type]}</span>
      <p className="text-sm font-black text-white uppercase tracking-wider flex-1">{message}</p>
      <button
        onClick={onClose}
        className="text-white/80 hover:text-white transition-colors"
        aria-label="Kapat"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

export default Toast;



