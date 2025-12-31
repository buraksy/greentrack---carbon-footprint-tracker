import React, { useState, useEffect } from 'react';

const ReadingProgress: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const progress = (scrollTop / (documentHeight - windowHeight)) * 100;
      setProgress(Math.min(100, Math.max(0, progress)));
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-black/20 z-[200]">
      <div
        className="h-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-sky-400 transition-all duration-150 ease-out shadow-lg shadow-emerald-500/50"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

export default ReadingProgress;



