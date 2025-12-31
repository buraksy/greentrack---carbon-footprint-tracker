
import React, { useState, useEffect } from 'react';
import { NAV_LINKS, LOGO_SVG } from '../constants';
import { AuthMode, UserProfile } from '../types';

interface NavbarProps {
  onAuth: (mode: AuthMode) => void;
  user: UserProfile | null;
  onLogout: () => void;
  onOpenSearch: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onAuth, user, onLogout, onOpenSearch }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${isScrolled ? 'bg-[#0f2422]/90 backdrop-blur-2xl py-3 border-b border-white/10 shadow-2xl' : 'bg-transparent py-8'}`}>
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href="#top" className="flex items-center gap-3 group">
              <div className={`w-10 h-10 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center transition-all duration-500 group-hover:rotate-6 group-hover:border-emerald-500/40 shadow-xl ${isScrolled ? 'scale-90' : 'scale-110'}`}>
                <div className="w-8 h-8">{LOGO_SVG}</div>
              </div>
              <div className="flex items-baseline gap-0.5 font-black text-lg tracking-tighter">
                <span className="text-emerald-400">Green</span>
                <span className="text-sky-500">Track</span>
              </div>
            </a>
          </div>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.href} 
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  const targetId = link.href.replace('#', '');
                  const element = document.getElementById(targetId) || document.querySelector(link.href);
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  } else if (link.href === '#top') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="px-4 py-2 text-[10px] font-black text-white/50 hover:text-emerald-400 uppercase tracking-[0.2em] transition-all relative group cursor-pointer"
                style={{ pointerEvents: 'auto' }}
              >
                {link.label}
                <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-emerald-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button 
              onClick={onOpenSearch}
              className="p-2.5 bg-white/5 border border-white/10 rounded-xl hover:border-emerald-500/40 transition-all group active:scale-95 hidden sm:flex relative"
              aria-label="Arama (Ctrl+K)"
              title="Arama (Ctrl+K)"
            >
              <svg className="w-4 h-4 text-white/30 group-hover:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[8px] text-white/20 font-black uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                Ctrl+K
              </span>
            </button>

            <div className="h-6 w-[1px] bg-white/10 mx-1 hidden lg:block"></div>

            <div className="hidden lg:flex items-center gap-2">
              <button 
                onClick={() => onAuth('login')} 
                className="px-4 py-2 text-[10px] font-black text-white/60 hover:text-white uppercase tracking-widest transition-colors"
              >
                Giriş Yap
              </button>
              <button 
                onClick={() => onAuth('signup')} 
                className="px-6 py-2.5 bg-emerald-500 text-slate-950 text-[10px] font-black rounded-xl hover:bg-emerald-400 transition-all uppercase tracking-widest shadow-lg shadow-emerald-500/20 active:scale-95"
              >
                Üye Ol
              </button>
            </div>

            <button 
              onClick={toggleMobileMenu}
              className="lg:hidden p-2.5 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:text-white"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-[90] lg:hidden transition-all duration-500 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-xl" onClick={toggleMobileMenu}></div>
        <div className={`absolute top-0 right-0 w-[80%] h-full bg-[#0f2422] border-l border-white/10 p-8 pt-24 transition-transform duration-500 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <nav className="flex flex-col gap-6">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.href} 
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  toggleMobileMenu();
                  const targetId = link.href.replace('#', '');
                  const element = document.getElementById(targetId) || document.querySelector(link.href);
                  if (element) {
                    setTimeout(() => {
                      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 300);
                  } else if (link.href === '#top') {
                    setTimeout(() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }, 300);
                  }
                }}
                className="text-xl font-black text-white/40 hover:text-emerald-400 uppercase tracking-widest transition-colors cursor-pointer"
                style={{ pointerEvents: 'auto' }}
              >
                {link.label}
              </a>
            ))}
            <div className="h-[1px] bg-white/10 my-4"></div>
            <div className="flex flex-col gap-4">
              <button 
                onClick={() => { onAuth('login'); toggleMobileMenu(); }} 
                className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black text-white uppercase tracking-widest"
              >
                Giriş Yap
              </button>
              <button 
                onClick={() => { onAuth('signup'); toggleMobileMenu(); }} 
                className="w-full py-4 bg-emerald-500 text-slate-950 rounded-2xl text-[10px] font-black uppercase tracking-widest"
              >
                Ücretsiz Katıl
              </button>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Navbar;
