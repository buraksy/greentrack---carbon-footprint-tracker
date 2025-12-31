
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Blog from './components/Blog';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LiveImpact from './components/LiveImpact';
import FeaturesShowcase from './components/FeaturesShowcase';
import HowItWorks from './components/HowItWorks';
import AuthModal from './components/AuthModal';
import EcologicalAdvisor from './components/EcologicalAdvisor';
import SearchOverlay from './components/SearchOverlay';
import Profile from './components/Profile';
import InfoModal from './components/InfoModal';
import CarbonCalculator from './components/CarbonCalculator';
import ScrollToTop from './components/ScrollToTop';
import Toast from './components/Toast';
import ReadingProgress from './components/ReadingProgress';
import KeyboardShortcuts from './components/KeyboardShortcuts';
import Confetti from './components/Confetti';
import CarbonPredictor from './components/CarbonPredictor';
import ChallengeSystem from './components/ChallengeSystem';
import AchievementGallery from './components/AchievementGallery';
import CarbonTimeline from './components/CarbonTimeline';
import SocialFeed from './components/SocialFeed';
import LearningHub from './components/LearningHub';
import Leaderboard from './components/Leaderboard';
import { AuthMode, UserProfile } from './types';

const App: React.FC = () => {
  const [authMode, setAuthMode] = useState<AuthMode>('none');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isAdvisorOpen, setIsAdvisorOpen] = useState(false);
  const [isPredictorOpen, setIsPredictorOpen] = useState(false);
  const [infoKey, setInfoKey] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type?: 'success' | 'error' | 'info' | 'warning' } | null>(null);
  const [confettiTrigger, setConfettiTrigger] = useState(false);

  useEffect(() => {
    let rafId: number;
    const handleMouseMove = (e: MouseEvent) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
        document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    
    const savedSession = localStorage.getItem('gt_session');
    if (savedSession) {
      try {
        setUser(JSON.parse(savedSession));
      } catch (e) {
        localStorage.removeItem('gt_session');
      }
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    const timeout = setTimeout(() => {
      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }, 500);

    return () => {
      clearTimeout(timeout);
      observer.disconnect();
    };
  }, [user]);

  const handleAuthSuccess = (userData: UserProfile) => {
    setUser(userData);
    localStorage.setItem('gt_session', JSON.stringify(userData));
    setAuthMode('none');
    setToast({ message: 'Başarıyla giriş yaptınız! 🎉', type: 'success' });
    setConfettiTrigger(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateUser = (updatedUser: UserProfile) => {
    setUser(updatedUser);
    localStorage.setItem('gt_session', JSON.stringify(updatedUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('gt_session');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen text-slate-100 selection:bg-emerald-500/30">
      {/* Skip to content for accessibility */}
      <a href="#main-content" className="skip-to-content">
        Ana İçeriğe Geç
      </a>
      <div className="mouse-glow" style={{ pointerEvents: 'none' }} />
      <div className="particle-bg" style={{ pointerEvents: 'none' }}>
        {[...Array(9)].map((_, i) => (
          <div key={i} className="particle" />
        ))}
      </div>
      <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#050a0a]" style={{ pointerEvents: 'none' }}>
        <div className="absolute inset-0 neural-bg opacity-40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_60%_at_50%_0%,rgba(16,185,129,0.25),transparent_70%)] opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_20%_80%,rgba(14,165,233,0.2),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_20%,rgba(20,184,166,0.15),transparent_55%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050a0a]/30 to-[#050a0a]" />
        <div className="absolute inset-0 animated-grid opacity-20" />
      </div>

      {!user && (
        <Navbar 
          onAuth={setAuthMode} 
          user={null} 
          onLogout={handleLogout} 
          onOpenSearch={() => setIsSearchOpen(true)} 
        />
      )}
      
      <main id="main-content" className="relative z-10" style={{ position: 'relative', zIndex: 10 }}>
        {user ? (
          <div className="min-h-screen" style={{ position: 'relative', zIndex: 10 }}>
            <Profile 
              user={user} 
              onLogout={handleLogout} 
              onUpdate={handleUpdateUser} 
              onOpenSearch={() => setIsSearchOpen(true)}
              onToast={(message, type) => setToast({ message, type })}
              onConfetti={() => setConfettiTrigger(true)}
            />
          </div>
        ) : (
          <div className="pt-16">
            <Hero 
              onAuth={setAuthMode} 
              onOpenCalculator={() => setIsCalculatorOpen(true)}
              onOpenPredictor={() => setIsPredictorOpen(true)}
            />
            <LiveImpact onOpenCalculator={() => setIsCalculatorOpen(true)} />
            <FeaturesShowcase onOpenAdvisor={() => setIsAdvisorOpen(true)} />
            <HowItWorks onAuth={setAuthMode} />
            <About onOpenCalculator={() => setIsCalculatorOpen(true)} />
            <ChallengeSystem onJoin={(id) => setToast({ message: `Yarışmaya katıldınız! 🎯`, type: 'success' })} />
            <AchievementGallery userBadges={user?.badges || []} />
            <CarbonTimeline userImpact={user?.impactKg || 0} />
            <SocialFeed 
              onLike={(id) => setToast({ message: 'Beğenildi! ❤️', type: 'success' })} 
              onComment={(id, comment) => setToast({ message: 'Yorum eklendi! 💬', type: 'success' })}
            />
            <LearningHub onComplete={(id) => setToast({ message: 'Ders tamamlandı! 📚', type: 'success' })} />
            <Leaderboard currentUserId={user?.username} />
            <Blog />
            <Testimonials />
            <Pricing onAuth={setAuthMode} />
            <FAQ />
            <Contact />
          </div>
        )}
      </main>

      {!user && <Footer onOpenInfo={setInfoKey} onOpenCalculator={() => setIsCalculatorOpen(true)} />}
      
      <EcologicalAdvisor isOpen={isAdvisorOpen} onToggle={setIsAdvisorOpen} />

      {authMode !== 'none' && <AuthModal mode={authMode} onClose={() => setAuthMode('none')} onSuccess={handleAuthSuccess} />}
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      {isCalculatorOpen && <CarbonCalculator onClose={() => setIsCalculatorOpen(false)} />}
      {isPredictorOpen && <CarbonPredictor onClose={() => setIsPredictorOpen(false)} />}
      {infoKey && <InfoModal infoKey={infoKey} onClose={() => setInfoKey(null)} />}
      
      {/* New Features */}
      <ScrollToTop />
      <ReadingProgress />
      <KeyboardShortcuts 
        onSearch={() => setIsSearchOpen(true)} 
        onCalculator={() => setIsCalculatorOpen(true)}
        onAdvisor={() => setIsAdvisorOpen(true)}
      />
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <Confetti trigger={confettiTrigger} onComplete={() => setConfettiTrigger(false)} />
    </div>
  );
};

export default App;
