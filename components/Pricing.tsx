
import React, { useState, useEffect, useRef } from 'react';
import { AuthMode } from '../types';

interface PricingProps {
  onAuth: (mode: AuthMode) => void;
}

const Pricing: React.FC<PricingProps> = ({ onAuth }) => {
  const [isYearly, setIsYearly] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const plans = [
    {
      name: "Öğrenci",
      price: 0,
      desc: "Gelecek için ücretsiz.",
      features: [
        'Temel Karbon Takibi',
        'Eğitim Kitaplığı Erişimi',
        'Topluluk Desteği',
        'Haftalık Özet Rapor',
        'Mobil Uygulama'
      ],
      color: "white",
      icon: '🎓',
      popular: false
    },
    {
      name: "Bireysel",
      price: isYearly ? 39 : 49,
      desc: "Bilinçli doğa dostları için.",
      features: [
        'AI Destekli Analiz',
        'Premium Rozetler',
        'Detaylı Haftalık Rapor',
        'Öncelikli Destek',
        'Gelişmiş Grafikler',
        'Sosyal Paylaşım'
      ],
      featured: true,
      icon: '⭐',
      popular: true
    },
    {
      name: "Kurumsal",
      price: isYearly ? 399 : 499,
      desc: "Profesyonel emisyon yönetimi.",
      features: [
        'Ekip Yönetimi',
        'CSR Raporu',
        'API Erişimi',
        'Özel Entegrasyonlar',
        'Dedike Destek',
        'Özel Eğitimler'
      ],
      color: "slate",
      icon: '🏢',
      popular: false
    }
  ];

  return (
    <section id="pricing" ref={sectionRef} className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-sky-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className={`text-center mb-20 reveal ${isVisible ? 'active' : ''}`}>
          <div className="inline-block px-5 py-2.5 mb-6 text-[9px] font-black tracking-[0.5em] uppercase gradient-text bg-emerald-500/10 rounded-full border border-emerald-500/30">
            FİYATLANDIRMA
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter uppercase text-glow">
            İhtiyacınıza Uygun <span className="gradient-text">Plan</span>
          </h2>
          <p className="text-base text-white/60 max-w-2xl mx-auto mb-12">
            Sürdürülebilirlik yolculuğunuz için en uygun planı seçin
          </p>
          
          {/* Enhanced Toggle */}
          <div className="inline-flex items-center gap-4 glass-card p-2 rounded-2xl border-white/10">
            <span className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
              !isYearly ? 'bg-gradient-to-r from-emerald-500 to-emerald-400 text-slate-950 shadow-lg' : 'text-white/50'
            }`}>
              Aylık
            </span>
            <button 
              onClick={() => setIsYearly(!isYearly)}
              className="relative w-16 h-8 bg-white/10 rounded-full border border-white/10 transition-all hover:border-emerald-500/30"
            >
              <div className={`absolute top-1 w-6 h-6 bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-500 shadow-lg ${
                isYearly ? 'left-9' : 'left-1'
              }`}></div>
            </button>
            <span className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
              isYearly ? 'bg-gradient-to-r from-emerald-500 to-emerald-400 text-slate-950 shadow-lg' : 'text-white/50'
            }`}>
              Yıllık
              <span className="ml-2 text-[10px] bg-emerald-500/20 px-2 py-0.5 rounded">%20 İNDİRİM</span>
            </span>
          </div>
        </div>

        <div className={`grid md:grid-cols-3 gap-8 max-w-7xl mx-auto reveal ${isVisible ? 'active' : ''}`}>
          {plans.map((plan, i) => (
            <div 
              key={i} 
              className={`glass-card p-10 rounded-3xl transition-all duration-700 flex flex-col cursor-pointer relative overflow-hidden group ${
                plan.featured 
                  ? 'border-2 border-emerald-500/50 bg-gradient-to-br from-emerald-950/30 to-transparent scale-105 z-10 hover:scale-110 shadow-2xl shadow-emerald-500/30' 
                  : 'border-white/10 hover:scale-105 hover:border-white/20'
              }`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-emerald-500 to-emerald-400 text-slate-950 px-6 py-2 rounded-bl-2xl rounded-tr-3xl">
                  <span className="text-[9px] font-black uppercase tracking-widest">Popüler</span>
                </div>
              )}

              {/* Icon */}
              <div className="text-5xl mb-6 transform group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500">
                {plan.icon}
              </div>

              <h3 className="text-3xl font-black text-white mb-3 uppercase tracking-tight">{plan.name}</h3>
              <p className="text-sm text-white/50 mb-8 font-medium">{plan.desc}</p>
              
              {/* Price */}
              <div className="mb-10 flex items-baseline gap-2">
                <span className="text-6xl font-black gradient-text">₺{plan.price}</span>
                <span className="text-sm text-white/40 font-bold uppercase tracking-widest">
                  / {isYearly ? 'yıl' : 'ay'}
                </span>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((f, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm font-medium text-white/70 group/item">
                    <svg className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0 group-hover/item:scale-125 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="group-hover/item:text-white transition-colors">{f}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button 
                onClick={() => onAuth('signup')} 
                className={`w-full py-5 rounded-2xl text-xs font-black uppercase tracking-widest transition-all relative overflow-hidden group/btn ${
                  plan.featured 
                    ? 'bg-gradient-to-r from-emerald-500 to-emerald-400 text-slate-950 hover:from-emerald-400 hover:to-emerald-300 shadow-xl shadow-emerald-500/30' 
                    : 'glass-card text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {plan.price === 0 ? 'Ücretsiz Başla' : 'Hemen Başla'}
                  <svg className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                {plan.featured && (
                  <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700" />
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Trust Section */}
        <div className="mt-20 text-center reveal">
          <div className="glass-card p-8 rounded-3xl border-white/10 inline-block">
            <div className="flex items-center justify-center gap-8 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-2xl">
                  🔒
                </div>
                <div className="text-left">
                  <div className="text-sm font-black text-white uppercase">Güvenli Ödeme</div>
                  <div className="text-xs text-white/50">SSL Şifreleme</div>
                </div>
              </div>
              <div className="w-px h-12 bg-white/10"></div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-sky-500/20 border border-sky-500/30 flex items-center justify-center text-2xl">
                  ↻
                </div>
                <div className="text-left">
                  <div className="text-sm font-black text-white uppercase">İptal Anytime</div>
                  <div className="text-xs text-white/50">7/24 İptal</div>
                </div>
              </div>
              <div className="w-px h-12 bg-white/10"></div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-2xl">
                  💳
                </div>
                <div className="text-left">
                  <div className="text-sm font-black text-white uppercase">Para İade</div>
                  <div className="text-xs text-white/50">30 Gün Garanti</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
