
import React, { useEffect, useState, useRef } from 'react';

interface FeaturesShowcaseProps {
  onOpenAdvisor: () => void;
}

const FeaturesShowcase: React.FC<FeaturesShowcaseProps> = ({ onOpenAdvisor }) => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const features = [
    {
      title: 'AI Destekli Analiz',
      description: 'Gemini AI ile karbon ayak izinizi derinlemesine analiz edin ve kişiselleştirilmiş öneriler alın.',
      icon: '🧠',
      color: 'emerald',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
      stats: ['%95 Doğruluk', 'Anlık Analiz', 'Kişiselleştirilmiş']
    },
    {
      title: 'Gamification Sistemi',
      description: 'Görevleri tamamlayarak puan kazanın, rozetler toplayın ve liderlik tablosunda yükselin.',
      icon: '🎮',
      color: 'sky',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
      stats: ['500+ Rozet', 'Seviye Sistemi', 'Liderlik Tablosu']
    },
    {
      title: 'Sosyal Topluluk',
      description: 'Arkadaşlarınızla yarışın, hedefler belirleyin ve birlikte daha sürdürülebilir bir gelecek inşa edin.',
      icon: '👥',
      color: 'teal',
      image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800',
      stats: ['450+ Topluluk', 'Takım Yarışları', 'Sosyal Paylaşım']
    },
    {
      title: 'Detaylı Raporlama',
      description: 'Haftalık, aylık ve yıllık raporlarınızı görselleştirin ve ilerlemenizi takip edin.',
      icon: '📊',
      color: 'amber',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
      stats: ['Görsel Grafikler', 'PDF Export', 'Karşılaştırma']
    },
  ];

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
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isVisible, features.length]);

      return (
        <section id="features" ref={sectionRef} className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-[600px] h-[600px] bg-sky-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className={`text-center mb-20 reveal ${isVisible ? 'active' : ''}`}>
          <div className="inline-block px-5 py-2.5 mb-6 text-[9px] font-black tracking-[0.5em] uppercase gradient-text bg-emerald-500/10 rounded-full border border-emerald-500/30">
            ÖZELLİKLER
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter uppercase text-glow">
            Platform <span className="gradient-text">Özellikleri</span>
          </h2>
          <p className="text-base text-white/60 max-w-2xl mx-auto">
            Sürdürülebilirlik yolculuğunuzu kolaylaştıran güçlü araçlar ve özellikler
          </p>
        </div>

        {/* Feature Tabs */}
        <div className="mb-12 reveal">
          <div className="flex flex-wrap justify-center gap-4">
            {features.map((feature, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveFeature(i);
                  // Eğer AI Analizi seçilirse advisor'ı aç
                  if (i === 0) {
                    setTimeout(() => {
                      onOpenAdvisor();
                    }, 300);
                  } else if (i === 2) {
                    // Sosyal Topluluk seçilirse Testimonials bölümüne git
                    setTimeout(() => {
                      const testimonialsSection = document.getElementById('testimonials');
                      if (testimonialsSection) {
                        testimonialsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }, 300);
                  }
                }}
                className={`px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all duration-500 cursor-pointer relative z-10 ${
                  activeFeature === i
                    ? 'bg-gradient-to-r from-emerald-500 to-emerald-400 text-slate-950 shadow-2xl shadow-emerald-500/30 scale-105'
                    : 'glass-card text-white/50 hover:text-white hover:bg-white/5'
                }`}
                style={{ pointerEvents: 'auto' }}
              >
                <span className="flex items-center gap-2">
                  <span className="text-xl">{feature.icon}</span>
                  {feature.title}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Active Feature Display */}
        <div className={`reveal ${isVisible ? 'active' : ''}`}>
          {features.map((feature, i) => (
            <div
              key={i}
              className={`glass-card rounded-3xl border-white/10 overflow-hidden transition-all duration-700 ${
                activeFeature === i
                  ? 'opacity-100 scale-100'
                  : 'opacity-0 scale-95 absolute inset-0 pointer-events-none'
              }`}
              style={{ zIndex: activeFeature === i ? 10 : 1 }}
            >
              <div className="grid md:grid-cols-2 gap-0">
                {/* Image Side */}
                <div className="relative h-96 md:h-auto overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${
                    feature.color === 'emerald' ? 'from-emerald-500/30 to-emerald-600/10' :
                    feature.color === 'sky' ? 'from-sky-500/30 to-sky-600/10' :
                    feature.color === 'teal' ? 'from-teal-500/30 to-teal-600/10' :
                    'from-amber-500/30 to-amber-600/10'
                  } z-10 transition-opacity duration-700 ${activeFeature === i ? 'opacity-0' : 'opacity-100'}`} />
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover transition-transform duration-1000"
                    style={{
                      transform: activeFeature === i ? 'scale(1.1)' : 'scale(1)'
                    }}
                  />
                  <div className="absolute inset-0 shimmer-effect opacity-0 hover:opacity-100 transition-opacity" />
                </div>

                {/* Content Side */}
                <div className="p-12 flex flex-col justify-center relative">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="text-6xl transform hover:rotate-12 transition-transform duration-500">
                        {feature.icon}
                      </div>
                      <div>
                        <div className={`text-[10px] font-black uppercase tracking-[0.3em] mb-2 ${
                          feature.color === 'emerald' ? 'text-emerald-400' :
                          feature.color === 'sky' ? 'text-sky-400' :
                          feature.color === 'teal' ? 'text-teal-400' :
                          'text-amber-400'
                        }`}>
                          ÖZELLİK {i + 1}
                        </div>
                        <h3 className="text-4xl font-black text-white mb-4 uppercase tracking-tight">
                          {feature.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-base text-white/70 mb-8 leading-relaxed">
                      {feature.description}
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4">
                      {feature.stats.map((stat, j) => (
                        <div
                          key={j}
                          className="glass-card p-4 rounded-xl border-white/5 text-center hover:scale-105 transition-transform"
                        >
                          <div className={`text-lg font-black mb-1 ${
                            feature.color === 'emerald' ? 'text-emerald-400' :
                            feature.color === 'sky' ? 'text-sky-400' :
                            feature.color === 'teal' ? 'text-teal-400' :
                            'text-amber-400'
                          }`}>
                            {stat}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        if (i === 0) {
                          // AI Analizi
                          onOpenAdvisor();
                        } else if (i === 2) {
                          // Sosyal Topluluk - Testimonials'a git
                          const testimonialsSection = document.getElementById('testimonials');
                          if (testimonialsSection) {
                            testimonialsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }
                        } else {
                          // Diğer özellikler - Pricing'e git
                          document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }}
                      className="mt-8 px-8 py-4 bg-gradient-to-r from-emerald-500 to-emerald-400 text-slate-950 font-black text-xs rounded-xl uppercase tracking-widest hover:from-emerald-400 hover:to-emerald-300 transition-all shadow-xl shadow-emerald-500/30 pointer-events-auto z-50 relative cursor-pointer"
                      style={{ pointerEvents: 'auto' }}
                    >
                      {i === 0 ? 'AI Analizi Al →' : i === 2 ? 'Topluluğa Katıl →' : 'Daha Fazla Bilgi →'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-4 gap-6 mt-16 reveal">
          {[
            { icon: '🔒', title: 'Güvenli', desc: 'Verileriniz şifrelenmiş', action: () => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' }) },
            { icon: '⚡', title: 'Hızlı', desc: 'Anlık analiz', action: () => onOpenAdvisor() },
            { icon: '📱', title: 'Mobil', desc: 'Her cihazda çalışır', action: () => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' }) },
            { icon: '🌐', title: 'Global', desc: '32 ülkede aktif', action: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) },
          ].map((item, i) => (
            <div
              key={i}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (item.action) item.action();
              }}
              className="glass-card p-6 rounded-2xl border-white/10 text-center group hover:scale-105 transition-all duration-500 cursor-pointer relative z-10"
              style={{ pointerEvents: 'auto' }}
            >
              <div className="text-4xl mb-4 transform group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500">
                {item.icon}
              </div>
              <h4 className="text-lg font-black text-white mb-2 uppercase">{item.title}</h4>
              <p className="text-xs text-white/50">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesShowcase;

