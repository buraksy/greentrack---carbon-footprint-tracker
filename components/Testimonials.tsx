
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  }, [next, isPaused]);

  return (
    <section id="testimonials" ref={sectionRef} className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-sky-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className={`text-center mb-20 reveal ${isVisible ? 'active' : ''}`}>
          <div className="inline-block px-5 py-2.5 mb-6 text-[9px] font-black tracking-[0.5em] uppercase gradient-text bg-emerald-500/10 rounded-full border border-emerald-500/30">
            TOPLULUK
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter uppercase text-glow">
            Kullanıcı <span className="gradient-text">Deneyimleri</span>
          </h2>
          <p className="text-base text-white/60 max-w-2xl mx-auto">
            Doğa dostu bir gelecek için GreenTrack ile yola çıkanların hikayeleri ve başarıları
          </p>
        </div>

        <div 
          className="relative max-w-5xl mx-auto reveal"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="overflow-hidden py-4">
            <div 
              className="flex transition-transform duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)]"
              style={{ transform: `translateX(calc(-${active * 100}%))` }}
            >
              {TESTIMONIALS.map((t, idx) => (
                <div 
                  key={t.id} 
                  className={`min-w-full px-6 transition-all duration-700 ${
                    active === idx ? 'opacity-100 scale-100' : 'opacity-30 scale-95 blur-sm'
                  }`}
                >
                  <div className="glass-card p-10 md:p-12 rounded-3xl border-white/10 relative overflow-hidden group">
                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    
                    <div className="flex flex-col md:flex-row gap-8 items-center md:items-start relative z-10">
                      {/* Avatar Section */}
                      <div className="flex-shrink-0 flex flex-col items-center">
                        <div className="relative">
                          <div className="w-24 h-24 rounded-3xl glass-card flex items-center justify-center text-5xl border-2 border-emerald-500/30 mb-4 shadow-2xl shadow-emerald-500/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                            {t.avatar}
                          </div>
                          <div className="absolute -top-2 -right-2 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center border-4 border-[#0a1a17]">
                            <svg className="w-5 h-5 text-slate-950" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </div>
                        <div className="flex gap-1 mb-4">
                          {[...Array(t.rating)].map((_, i) => (
                            <svg key={i} className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <div className="px-4 py-2 bg-emerald-500/20 rounded-xl border border-emerald-500/30">
                          <div className="text-xs font-black text-emerald-400 uppercase tracking-widest">Doğrulanmış</div>
                        </div>
                      </div>

                      {/* Content Section */}
                      <div className="flex-1 text-center md:text-left">
                        <h4 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">
                          {t.name}
                        </h4>
                        <p className="text-sm font-black text-emerald-400 uppercase tracking-[0.2em] mb-6">
                          {t.role}
                        </p>
                        <blockquote className="text-lg text-white/70 font-medium italic leading-relaxed mb-6 relative">
                          <div className="absolute -top-4 -left-4 text-6xl text-emerald-500/20 font-serif">"</div>
                          <span className="relative z-10">{t.quote}</span>
                          <div className="absolute -bottom-4 -right-4 text-6xl text-emerald-500/20 font-serif">"</div>
                        </blockquote>
                        <div className="flex items-center gap-4 justify-center md:justify-start">
                          <div className="px-4 py-2 glass-card rounded-xl border-white/5">
                            <div className="text-xl font-black gradient-text">+{Math.floor(Math.random() * 500) + 200}kg</div>
                            <div className="text-[9px] text-white/40 uppercase tracking-widest">Azaltım</div>
                          </div>
                          <div className="px-4 py-2 glass-card rounded-xl border-white/5">
                            <div className="text-xl font-black text-sky-400">{Math.floor(Math.random() * 50) + 20}</div>
                            <div className="text-[9px] text-white/40 uppercase tracking-widest">Görev</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Shine Effect */}
                    <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Enhanced Navigation Dots */}
          <div className="flex justify-center gap-3 mt-10">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`transition-all duration-500 rounded-full ${
                  active === i 
                    ? 'bg-gradient-to-r from-emerald-500 to-emerald-400 w-12 h-2 shadow-lg shadow-emerald-500/30 scale-110' 
                    : 'bg-white/10 w-2 h-2 hover:bg-white/30 hover:scale-125'
                }`}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={() => setActive((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 glass-card rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-emerald-500/30 transition-all group"
          >
            <svg className="w-6 h-6 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => setActive((prev) => (prev + 1) % TESTIMONIALS.length)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 glass-card rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-emerald-500/30 transition-all group"
          >
            <svg className="w-6 h-6 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 reveal">
          {[
            { icon: '⭐', label: '4.9/5', desc: 'Kullanıcı Puanı' },
            { icon: '👥', label: '450+', desc: 'Aktif Topluluk' },
            { icon: '🏆', label: '%98', desc: 'Memnuniyet' },
            { icon: '🌍', label: '32', desc: 'Ülke' },
          ].map((badge, i) => (
            <div
              key={i}
              className="glass-card p-6 rounded-2xl border-white/10 text-center group hover:scale-105 transition-all duration-500"
            >
              <div className="text-4xl mb-3 transform group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500">
                {badge.icon}
              </div>
              <div className="text-2xl font-black gradient-text mb-2">{badge.label}</div>
              <div className="text-xs text-white/50 uppercase tracking-widest">{badge.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
