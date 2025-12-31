
import React, { useEffect, useState, useRef } from 'react';
import { AuthMode } from '../types';

interface HowItWorksProps {
  onAuth: (mode: AuthMode) => void;
}

const HowItWorks: React.FC<HowItWorksProps> = ({ onAuth }) => {
  const [activeStep, setActiveStep] = useState(0);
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

  useEffect(() => {
    if (!isVisible) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 5000);

    return () => clearInterval(interval);
  }, [isVisible]);

  const steps = [
    {
      number: '01',
      title: 'Kayıt Ol',
      description: 'Hızlı ve kolay kayıt işlemi ile başlayın. E-posta veya sosyal medya hesabınızla giriş yapın.',
      icon: '📝',
      color: 'emerald',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800'
    },
    {
      number: '02',
      title: 'Verilerini Gir',
      description: 'Günlük aktivitelerinizi, ulaşım tercihlerinizi ve tüketim alışkanlıklarınızı kaydedin.',
      icon: '📊',
      color: 'sky',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800'
    },
    {
      number: '03',
      title: 'AI Analizi Al',
      description: 'Gemini AI ile karbon ayak izinizi analiz edin ve kişiselleştirilmiş öneriler alın.',
      icon: '🧠',
      color: 'teal',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800'
    },
    {
      number: '04',
      title: 'Hedefler Belirle',
      description: 'Görevleri tamamlayın, rozetler kazanın ve sürdürülebilirlik yolculuğunuzda ilerleyin.',
      icon: '🎯',
      color: 'amber',
      image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800'
    },
  ];

  return (
    <section ref={sectionRef} className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-sky-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className={`text-center mb-20 reveal ${isVisible ? 'active' : ''}`}>
          <div className="inline-block px-5 py-2.5 mb-6 text-[9px] font-black tracking-[0.5em] uppercase gradient-text bg-emerald-500/10 rounded-full border border-emerald-500/30">
            NASIL ÇALIŞIR?
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter uppercase text-glow">
            <span className="gradient-text">4 Adımda</span> Başlayın
          </h2>
          <p className="text-base text-white/60 max-w-2xl mx-auto">
            Sürdürülebilirlik yolculuğunuza başlamak hiç bu kadar kolay olmamıştı
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="relative max-w-6xl mx-auto">
          {/* Connection Line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-sky-500 to-teal-500 opacity-20 transform -translate-y-1/2" />
          
          <div className="grid md:grid-cols-4 gap-8 reveal">
            {steps.map((step, i) => (
              <div
                key={i}
                className={`relative glass-card p-8 rounded-3xl border-white/10 transition-all duration-700 cursor-pointer group ${
                  activeStep === i 
                    ? 'scale-105 border-emerald-500/40 shadow-2xl shadow-emerald-500/20' 
                    : 'hover:scale-105 hover:border-white/20'
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveStep(i);
                }}
                style={{ animationDelay: `${i * 0.15}s`, pointerEvents: 'auto' }}
              >
                {/* Step Number Badge */}
                <div className={`absolute -top-4 left-8 w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-black border-4 border-[#0a1a17] ${
                  step.color === 'emerald' ? 'bg-emerald-500' :
                  step.color === 'sky' ? 'bg-sky-500' :
                  step.color === 'teal' ? 'bg-teal-500' :
                  'bg-amber-500'
                } ${activeStep === i ? 'scale-125 shadow-lg' : ''} transition-all duration-500`}>
                  {step.number}
                </div>

                {/* Icon */}
                <div className="text-5xl mb-6 transform group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500">
                  {step.icon}
                </div>

                {/* Content */}
                <h3 className="text-xl font-black text-white mb-4 uppercase tracking-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">
                  {step.description}
                </p>

                {/* Active Indicator */}
                {activeStep === i && (
                  <div className="absolute inset-0 rounded-3xl border-2 border-emerald-500/50 animate-pulse" />
                )}

                {/* Shine Effect */}
                <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
              </div>
            ))}
          </div>
        </div>

        {/* Visual Step Display */}
        <div className="mt-20 reveal">
          <div className="glass-card p-12 rounded-3xl border-white/10 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
              <div>
                <div className={`text-6xl mb-6 transform transition-all duration-700 ${
                  activeStep === 0 ? 'scale-125 rotate-12' :
                  activeStep === 1 ? 'scale-125 -rotate-12' :
                  activeStep === 2 ? 'scale-125 rotate-12' :
                  'scale-125 -rotate-12'
                }`}>
                  {steps[activeStep].icon}
                </div>
                <div className={`text-[10px] font-black uppercase tracking-[0.3em] mb-4 ${
                  steps[activeStep].color === 'emerald' ? 'text-emerald-400' :
                  steps[activeStep].color === 'sky' ? 'text-sky-400' :
                  steps[activeStep].color === 'teal' ? 'text-teal-400' :
                  'text-amber-400'
                }`}>
                  ADIM {steps[activeStep].number}
                </div>
                <h3 className="text-4xl font-black text-white mb-6 uppercase tracking-tight">
                  {steps[activeStep].title}
                </h3>
                <p className="text-lg text-white/70 leading-relaxed mb-8">
                  {steps[activeStep].description}
                </p>
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onAuth('signup');
                  }}
                  className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-emerald-400 text-slate-950 font-black text-xs rounded-xl uppercase tracking-widest hover:from-emerald-400 hover:to-emerald-300 transition-all shadow-xl shadow-emerald-500/30 cursor-pointer"
                >
                  Hemen Başla →
                </button>
              </div>

              <div className="relative">
                <div className="aspect-square rounded-3xl overflow-hidden">
                  <img
                    src={steps[activeStep].image}
                    alt={steps[activeStep].title}
                    className="w-full h-full object-cover transition-all duration-700"
                    style={{
                      transform: activeStep % 2 === 0 ? 'scale(1.1) rotate(2deg)' : 'scale(1.1) rotate(-2deg)'
                    }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${
                    steps[activeStep].color === 'emerald' ? 'from-emerald-500/20 to-transparent' :
                    steps[activeStep].color === 'sky' ? 'from-sky-500/20 to-transparent' :
                    steps[activeStep].color === 'teal' ? 'from-teal-500/20 to-transparent' :
                    'from-amber-500/20 to-transparent'
                  } transition-opacity duration-700`} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

