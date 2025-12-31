
import React, { useEffect, useState, useRef } from 'react';
import { AuthMode } from '../types';

interface HeroProps {
  onAuth: (mode: AuthMode) => void;
  onOpenCalculator: () => void;
  onOpenPredictor?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onAuth, onOpenCalculator, onOpenPredictor }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [typedText, setTypedText] = useState("");
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [stats, setStats] = useState([
    { val: 0, label: 'AZALTIM', suffix: 'M+', icon: '🌱' },
    { val: 0, label: 'TOPLULUK', suffix: '+', icon: '👥' },
    { val: 0, label: 'BÖLGE', suffix: '', icon: '🌍' },
    { val: 0, label: 'BAŞARI', suffix: '%', icon: '⭐' },
  ]);
  const heroRef = useRef<HTMLElement>(null);
  const fullText = "Gezegeni Koru, Geleceğini İnşa Et";
  const typingSpeed = 50;
  
  useEffect(() => {
    let rafId: number | null = null;
    const handleMove = (e: MouseEvent) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        setTilt({ x, y });
        setMousePos({ x: e.clientX, y: e.clientY });
      });
    };

    let scrollRafId: number | null = null;
    const handleScroll = () => {
      if (scrollRafId) cancelAnimationFrame(scrollRafId);
      scrollRafId = requestAnimationFrame(() => {
        setScrollY(window.scrollY);
      });
    };

    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTypedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, typingSpeed);

    // Animate stats
    const targetStats = [
      { val: 1.2, label: 'AZALTIM', suffix: 'M+', icon: '🌱' },
      { val: 450, label: 'TOPLULUK', suffix: '+', icon: '👥' },
      { val: 32, label: 'BÖLGE', suffix: '', icon: '🌍' },
      { val: 98, label: 'BAŞARI', suffix: '%', icon: '⭐' },
    ];

    const animateStats = () => {
      setStats(prev => prev.map((stat, i) => {
        const target = targetStats[i].val;
        const current = stat.val;
        const diff = target - current;
        if (Math.abs(diff) > 0.1) {
          return { ...stat, val: current + diff * 0.1 };
        }
        return { ...stat, val: target };
      }));
    };

    // Optimize stats animation - only run when needed
    let statsInterval: NodeJS.Timeout | null = null;
    const startStatsAnimation = () => {
      if (statsInterval) return;
      statsInterval = setInterval(animateStats, 300);
    };
    
    // Delay stats animation start
    const statsTimeout = setTimeout(startStatsAnimation, 1000);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('scroll', handleScroll);
      clearInterval(typingInterval);
      if (statsInterval) clearInterval(statsInterval);
      clearTimeout(statsTimeout);
      if (rafId) cancelAnimationFrame(rafId);
      if (scrollRafId) cancelAnimationFrame(scrollRafId);
    };
  }, []);

  const firstPart = "Gezegeni Koru, ";
  const secondPart = typedText.startsWith(firstPart) ? typedText.slice(firstPart.length) : "";
  const parallaxOffset = scrollY * 0.3;

  return (
    <>
    <section 
      id="top" 
      ref={heroRef}
      className="relative pt-32 pb-32 min-h-[100vh] flex items-center overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div 
        className="absolute top-20 left-10 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse"
        style={{ 
          transform: `translate(${mousePos.x * 0.03}px, ${mousePos.y * 0.03}px)`,
          transition: 'transform 0.5s ease-out'
        }}
      />
      <div 
        className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-sky-500/15 rounded-full blur-3xl animate-pulse"
        style={{ 
          transform: `translate(${-mousePos.x * 0.02}px, ${-mousePos.y * 0.02}px)`,
          transition: 'transform 0.5s ease-out',
          animationDelay: '1s'
        }}
      />
      <div 
        className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-3xl"
        style={{ 
          transform: `translate(calc(-50% + ${mousePos.x * 0.01}px), calc(-50% + ${mousePos.y * 0.01}px))`,
          transition: 'transform 0.7s ease-out'
        }}
      />

      {/* Floating Icons */}
      {['🌿', '🌍', '⚡', '🌱', '💚', '🌳'].map((icon, i) => (
        <div
          key={i}
          className="absolute text-4xl opacity-20 animate-float"
          style={{
            left: `${10 + i * 15}%`,
            top: `${20 + (i % 3) * 30}%`,
            animationDelay: `${i * 0.5}s`,
            animationDuration: `${15 + i * 2}s`,
            transform: `translate(${mousePos.x * (0.01 + i * 0.005)}px, ${mousePos.y * (0.01 + i * 0.005)}px)`
          }}
        >
          {icon}
        </div>
      ))}

      <div 
        className="container mx-auto px-6 relative z-10 text-center transition-transform duration-700 ease-out transform-3d perspective-1000"
        style={{ 
          transform: `
            perspective(1500px) 
            rotateY(${tilt.x * 0.5}deg) 
            rotateX(${-tilt.y * 0.5}deg)
            translateY(${parallaxOffset}px)
            translateZ(0)
          `,
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          willChange: 'transform'
        }}
      >
        {/* Badge */}
        <div className="inline-block px-5 py-2.5 mb-8 text-[9px] font-black tracking-[0.5em] uppercase gradient-text bg-emerald-500/10 rounded-full border border-emerald-500/30 backdrop-blur-xl relative overflow-hidden group">
          <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="relative z-10 flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
            Sürdürülebilir Dönüşüm
          </span>
        </div>
        
        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-[1.1] tracking-tighter text-glow min-h-[2.2em] md:min-h-0 uppercase">
          <span className="typing-cursor block">
            {typedText.length <= firstPart.length ? (
              <span className="text-white">{typedText}</span>
            ) : (
              <>
                <span className="text-white">{firstPart}</span>
                <span className="gradient-text">{secondPart}</span>
              </>
            )}
          </span>
        </h1>
        
        {/* Subtitle */}
        <p className="text-base md:text-lg text-white/70 max-w-3xl mx-auto mb-12 leading-relaxed font-medium reveal">
          Günlük alışkanlıklarınızın karbon maliyetini anlık olarak görün. 
          <br className="hidden md:block" />
          Bilinçli kararlar vererek ekolojik mirasınızı bugün şekillendirin.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-20 reveal">
          <button 
            onClick={() => onAuth('signup')}
            className="group relative w-full sm:w-auto px-12 py-5 bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-500 text-slate-950 text-xs font-black rounded-2xl hover:from-emerald-400 hover:via-emerald-300 hover:to-emerald-400 transition-all uppercase tracking-widest shadow-2xl shadow-emerald-500/40 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-3">
              Hemen Katıl
              <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-white/30 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            <div className="pulse-ring absolute inset-0 rounded-2xl" />
          </button>
          <a 
            href="#about" 
            className="group w-full sm:w-auto px-12 py-5 glass-card text-white text-xs font-black rounded-2xl hover:bg-white/10 transition-all uppercase tracking-widest flex items-center justify-center gap-3 relative overflow-hidden"
          >
            <span className="relative z-10">Keşfet</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          </a>
        </div>

        {/* Enhanced Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto reveal">
          {stats.map((stat, i) => (
            <div 
              key={i} 
              onClick={onOpenCalculator}
              className="glass-card group p-6 rounded-2xl border-white/10 relative overflow-hidden cursor-pointer hover:scale-105 transition-all duration-500"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${
                i === 0 ? 'from-emerald-500/20 to-emerald-600/10' :
                i === 1 ? 'from-sky-500/20 to-sky-600/10' :
                i === 2 ? 'from-teal-500/20 to-teal-600/10' :
                'from-amber-500/20 to-amber-600/10'
              } opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              {/* Icon */}
              <div className="text-4xl mb-4 transform group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500">
                {stat.icon}
              </div>
              
              {/* Value */}
              <div className="text-3xl md:text-4xl font-black mb-2 gradient-text transition-transform duration-500 group-hover:scale-110 counter-animate">
                {stat.val.toFixed(stat.label === 'AZALTIM' ? 1 : 0)}{stat.suffix}
              </div>
              
              {/* Label */}
              <div className="text-[9px] font-bold text-white/40 uppercase tracking-[0.3em] group-hover:text-white/60 transition-colors">
                {stat.label}
              </div>

              {/* Shine Effect */}
              <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>


        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2">
            <span className="text-[8px] font-black text-white/30 uppercase tracking-widest">Kaydır</span>
            <div className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center p-2">
              <div className="w-1.5 h-3 bg-emerald-400 rounded-full animate-pulse" />
            </div>
          </div>
        </div>
      </div>

    </section>

    {/* Live Impact Tracker - Fixed Position (Completely Outside Transform Context) */}
    <div className="container mx-auto px-6 relative z-20 py-20 reveal" style={{ 
      position: 'relative', 
      zIndex: 20, 
      transform: 'none !important',
      isolation: 'isolate',
      pointerEvents: 'auto',
      width: '100%',
      maxWidth: '100%'
    }}>
      <div className="glass-card p-8 rounded-3xl border-white/10 max-w-4xl mx-auto" style={{ 
        position: 'relative', 
        zIndex: 20, 
        transform: 'none !important', 
        width: '100%',
        willChange: 'auto',
        backfaceVisibility: 'visible'
      }}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.3em]">CANLI ETKİ TAKİBİ</span>
            </div>
            <h3 className="text-2xl font-black text-white">Şu Anda Dünya Çapında</h3>
          </div>
          <div className="text-right">
            <div className="text-4xl font-black gradient-text">1,247</div>
            <div className="text-[9px] text-white/40 uppercase tracking-widest">AKTİF KULLANICI</div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 mb-6" style={{ position: 'relative', zIndex: 20 }}>
          {[
            { label: 'Bugün Azaltılan', value: '2,847', unit: 'kg CO₂', color: 'emerald' },
            { label: 'Bu Hafta', value: '18,392', unit: 'kg CO₂', color: 'sky' },
            { label: 'Bu Ay', value: '89,234', unit: 'kg CO₂', color: 'teal' },
          ].map((item, i) => (
            <div 
              key={i} 
              className="text-center p-4 rounded-xl bg-white/5 border border-white/5 group hover:border-emerald-500/30 transition-all cursor-pointer" 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onOpenCalculator();
              }}
              style={{ position: 'relative', zIndex: 20, transform: 'none !important' }}
            >
              <div className={`text-2xl font-black mb-1 ${
                item.color === 'emerald' ? 'text-emerald-400' :
                item.color === 'sky' ? 'text-sky-400' : 'text-teal-400'
              }`}>
                {item.value}
              </div>
              <div className="text-[8px] text-white/30 uppercase tracking-widest mb-1">{item.unit}</div>
              <div className="text-[9px] text-white/50 font-bold">{item.label}</div>
            </div>
          ))}
        </div>
        <div className="flex gap-3">
          <button 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onOpenCalculator();
            }}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-400 text-slate-950 font-black text-xs rounded-xl uppercase tracking-widest hover:from-emerald-400 hover:to-emerald-300 transition-all shadow-xl shadow-emerald-500/30 cursor-pointer relative z-20"
            style={{ position: 'relative', zIndex: 20, transform: 'none !important', pointerEvents: 'auto' }}
          >
            Hesapla →
          </button>
          {onOpenPredictor && (
            <button 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onOpenPredictor();
              }}
              className="flex-1 px-6 py-3 glass-card border border-white/10 text-white font-black text-xs rounded-xl uppercase tracking-widest hover:bg-white/10 transition-all cursor-pointer relative z-20"
              style={{ position: 'relative', zIndex: 20, transform: 'none !important', pointerEvents: 'auto' }}
            >
              AI Tahmin →
            </button>
          )}
        </div>
      </div>
    </div>
    </>
  );
};

export default Hero;
