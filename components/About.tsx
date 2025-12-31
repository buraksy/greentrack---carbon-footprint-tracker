
import React, { useEffect, useState, useRef } from 'react';

interface AboutProps {
  onOpenCalculator?: () => void;
}

const About: React.FC<AboutProps> = ({ onOpenCalculator }) => {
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

  return (
    <section id="about" ref={sectionRef} className="py-32 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className={`text-center mb-20 reveal ${isVisible ? 'active' : ''}`}>
          <div className="inline-block px-5 py-2.5 mb-6 text-[9px] font-black tracking-[0.5em] uppercase gradient-text bg-emerald-500/10 rounded-full border border-emerald-500/30">
            Neyi Değiştiriyoruz?
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter uppercase text-glow">
            Geleceği Veriyle <br className="hidden md:block" />
            <span className="gradient-text">Şekillendir</span>
          </h2>
          <p className="text-base text-white/60 max-w-3xl mx-auto leading-relaxed">
            Ekolojik ayak izinizi azaltmak için sadece iyi niyet yetmez, doğru strateji ve anlık veri gerekir. 
            <br className="hidden md:block" />
            GreenTrack, bu karmaşık verileri herkes için anlaşılır eylemlere dönüştürür.
          </p>
        </div>

        {/* Mission & Vision - Enhanced */}
        <div className="grid md:grid-cols-2 gap-8 mb-20 reveal">
          <div 
            onClick={() => {
              const featuresSection = document.getElementById('features');
              if (featuresSection) {
                featuresSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
              } else {
                document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            className={`glass-card p-10 rounded-3xl border-white/10 flex flex-col md:flex-row gap-8 items-center overflow-hidden group transition-all duration-700 hover:scale-[1.02] cursor-pointer ${
              isVisible ? 'active' : ''
            }`} 
            style={{ animationDelay: '0.1s' }}
          >
            <div className="w-full md:w-2/5 h-64 rounded-2xl overflow-hidden shadow-2xl relative">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/30 to-transparent mix-blend-overlay group-hover:opacity-0 transition-opacity duration-700 z-10" />
              <img 
                src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=800" 
                alt="Misyon" 
                className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-1000 ease-out grayscale-[30%] group-hover:grayscale-0" 
              />
              <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex-1 relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-1.5 bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full"></div>
                <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse shadow-lg shadow-emerald-500/50"></div>
              </div>
              <h3 className="text-3xl font-black gradient-text mb-5 tracking-tight uppercase">Misyonumuz</h3>
              <p className="text-sm text-white/60 leading-relaxed font-medium mb-6">
                Sürdürülebilir alışkanlıkları teknolojiyle birleştirerek, her bireyin karbon ayak izini şeffaf bir şekilde takip etmesini sağlamak.
              </p>
              <div 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  const featuresSection = document.getElementById('features');
                  if (featuresSection) {
                    featuresSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  } else {
                    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 text-xs font-black uppercase tracking-widest transition-colors cursor-pointer relative z-20"
                style={{ pointerEvents: 'auto' }}
              >
                <span>Daha Fazla</span>
                <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
            </div>
          </div>
          
          <div 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              const featuresSection = document.getElementById('features');
              if (featuresSection) {
                featuresSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
              } else {
                document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            className={`glass-card p-10 rounded-3xl border-white/10 flex flex-col md:flex-row gap-8 items-center overflow-hidden group transition-all duration-700 hover:scale-[1.02] cursor-pointer ${
              isVisible ? 'active' : ''
            }`} 
            style={{ animationDelay: '0.2s', pointerEvents: 'auto' }}
          >
            <div className="w-full md:w-2/5 h-64 rounded-2xl overflow-hidden shadow-2xl relative">
              <div className="absolute inset-0 bg-gradient-to-br from-sky-500/30 to-transparent mix-blend-overlay group-hover:opacity-0 transition-opacity duration-700 z-10" />
              <img 
                src="https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&q=80&w=800" 
                alt="Vizyon" 
                className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-1000 ease-out grayscale-[30%] group-hover:grayscale-0" 
              />
              <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex-1 relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-1.5 bg-gradient-to-r from-sky-500 to-sky-400 rounded-full"></div>
                <div className="w-3 h-3 bg-sky-400 rounded-full animate-pulse shadow-lg shadow-sky-500/50"></div>
              </div>
              <h3 className="text-3xl font-black text-sky-400 mb-5 tracking-tight uppercase">Vizyonumuz</h3>
              <p className="text-sm text-white/60 leading-relaxed font-medium mb-6">
                Karbon nötr bir dünyanın, bireysel ve kurumsal adımların toplamıyla ulaşılacak bir gerçek olduğu bir gelecek inşa etmek.
              </p>
              <div 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  const featuresSection = document.getElementById('features');
                  if (featuresSection) {
                    featuresSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  } else {
                    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="flex items-center gap-2 text-sky-400 hover:text-sky-300 text-xs font-black uppercase tracking-widest transition-colors cursor-pointer relative z-20"
                style={{ pointerEvents: 'auto' }}
              >
                <span>Daha Fazla</span>
                <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid - Enhanced */}
        <div className="grid md:grid-cols-3 gap-8 reveal">
          {[
            { 
              title: 'Hızlı Analiz', 
              desc: 'Tüketim verilerini anında işleyerek karbon maliyetini saniyeler içinde sunuyoruz.',
              image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
              accent: 'emerald',
              icon: '⚡',
              gradient: 'from-emerald-500/20 to-emerald-600/10',
              stats: ['%99 Doğruluk', 'Anlık Sonuç', 'AI Destekli']
            },
            { 
              title: 'Sosyal Etki', 
              desc: 'Diğer kullanıcılarla hedefler belirleyin, sürdürülebilirliği bir takım oyununa dönüştürün.',
              image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800',
              accent: 'sky',
              icon: '👥',
              gradient: 'from-sky-500/20 to-sky-600/10',
              stats: ['450+ Topluluk', 'Takım Yarışları', 'Sosyal Paylaşım']
            },
            { 
              title: 'Gelişmiş Rapor', 
              desc: 'Haftalık ve aylık bazda emisyon trendlerinizi görerek tasarruf noktalarını keşfedin.',
              image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
              accent: 'teal',
              icon: '📊',
              gradient: 'from-teal-500/20 to-teal-600/10',
              stats: ['Görsel Grafikler', 'PDF Export', 'Karşılaştırma']
            },
          ].map((item, i) => (
            <div 
              key={i} 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (i === 0) {
                  // Hızlı Analiz için calculator aç
                  if (onOpenCalculator) {
                    onOpenCalculator();
                  }
                } else if (i === 1) {
                  // Sosyal Etki için scroll to testimonials
                  document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else {
                  // Gelişmiş Rapor için scroll to pricing
                  document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className={`glass-card group rounded-3xl border-white/10 transition-all duration-700 overflow-hidden flex flex-col h-full cursor-pointer hover:scale-[1.02] ${
                isVisible ? 'active' : ''
              }`}
              style={{ animationDelay: `${(i + 1) * 0.15}s`, pointerEvents: 'auto' }}
            >
              <div className="h-72 w-full overflow-hidden relative">
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-1000 ease-out grayscale-[40%] group-hover:grayscale-0" 
                />
                <div className="absolute top-6 left-6 z-20 flex items-center gap-2">
                  <span className="px-4 py-2 glass-card rounded-xl text-[8px] font-black text-white uppercase tracking-widest border border-white/20 backdrop-blur-xl">
                    Modül 0{i+1}
                  </span>
                  <div className="text-3xl transform group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500">
                    {item.icon}
                  </div>
                </div>
                <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              
              <div className="p-8 flex flex-col flex-1 relative">
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-3 h-3 rounded-full ${
                    i === 0 ? 'bg-emerald-400' : 
                    i === 1 ? 'bg-sky-400' : 
                    'bg-teal-400'
                  } group-hover:animate-ping shadow-lg`}></div>
                  <h3 className="text-2xl font-black text-white tracking-tight uppercase group-hover:gradient-text transition-all">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm text-white/50 leading-relaxed font-medium group-hover:text-white/70 transition-colors mb-6 flex-1">
                  {item.desc}
                </p>
                
                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/5">
                  {item.stats.map((stat, j) => (
                    <div
                      key={j}
                      className="text-center p-3 glass-card rounded-xl border-white/5 hover:border-emerald-500/30 transition-all"
                    >
                      <div className={`text-xs font-black mb-1 ${
                        i === 0 ? 'text-emerald-400' : 
                        i === 1 ? 'text-sky-400' : 
                        'text-teal-400'
                      }`}>
                        {stat}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Arrow Indicator */}
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (i === 0) {
                      // Hızlı Analiz için calculator aç
                      if (onOpenCalculator) {
                        onOpenCalculator();
                      } else {
                        document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    } else if (i === 1) {
                      // Sosyal Etki için scroll to testimonials
                      document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    } else {
                      // Gelişmiş Rapor için scroll to pricing
                      document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  className="mt-6 flex items-center gap-2 text-[10px] font-black text-white/30 group-hover:text-emerald-400 transition-colors uppercase tracking-widest cursor-pointer relative z-10"
                  style={{ pointerEvents: 'auto' }}
                >
                  <span>Detayları Gör</span>
                  <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
