import React, { useEffect } from 'react';

interface KeyboardShortcutsProps {
  onSearch: () => void;
  onCalculator?: () => void;
  onAdvisor?: () => void;
}

const KeyboardShortcuts: React.FC<KeyboardShortcutsProps> = ({ onSearch, onCalculator, onAdvisor }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + K for search
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        onSearch();
      }

      // Ctrl/Cmd + / for calculator
      if ((e.ctrlKey || e.metaKey) && e.key === '/') {
        e.preventDefault();
        onCalculator?.();
      }

      // Ctrl/Cmd + . for advisor
      if ((e.ctrlKey || e.metaKey) && e.key === '.') {
        e.preventDefault();
        onAdvisor?.();
      }

      // Escape to close modals
      if (e.key === 'Escape') {
        // This will be handled by individual modals
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSearch, onCalculator, onAdvisor]);

  return null;
};

export default KeyboardShortcuts;



