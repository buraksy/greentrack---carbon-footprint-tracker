
import React, { useEffect, useState } from 'react';

interface LiveImpactProps {
  onOpenCalculator: () => void;
}

const LiveImpact: React.FC<LiveImpactProps> = ({ onOpenCalculator }) => {
  const [impactData, setImpactData] = useState({
    totalReduction: 1247892,
    activeUsers: 1247,
    treesPlanted: 89432,
    countries: 32,
  });

  const [animatedValues, setAnimatedValues] = useState({
    totalReduction: 0,
    activeUsers: 0,
    treesPlanted: 0,
    countries: 0,
  });

  useEffect(() => {
    // Slower updates for better performance
    const interval = setInterval(() => {
      setImpactData(prev => ({
        totalReduction: prev.totalReduction + Math.floor(Math.random() * 20),
        activeUsers: prev.activeUsers + Math.floor(Math.random() * 2),
        treesPlanted: prev.treesPlanted + Math.floor(Math.random() * 5),
        countries: prev.countries,
      }));
    }, 5000);

    // Animate numbers using requestAnimationFrame for smoother performance
    let rafId: number;
    const animate = () => {
      setAnimatedValues(prev => ({
        totalReduction: prev.totalReduction + (impactData.totalReduction - prev.totalReduction) * 0.05,
        activeUsers: prev.activeUsers + (impactData.activeUsers - prev.activeUsers) * 0.05,
        treesPlanted: prev.treesPlanted + (impactData.treesPlanted - prev.treesPlanted) * 0.05,
        countries: impactData.countries,
      }));
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      clearInterval(interval);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [impactData]);

  return (
    <section 
      id="live-impact" 
      className="py-32 relative" 
      style={{ 
        position: 'relative', 
        width: '100%', 
        minHeight: '600px',
        overflow: 'visible',
        transform: 'translateZ(0)',
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        willChange: 'auto'
      }}
    >
      {/* Background Effects */}
      <div className="absolute inset-0" style={{ pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative" style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '100%', transform: 'translateZ(0)' }}>
        <div className="text-center mb-16 reveal">
          <div className="inline-block px-4 py-2 mb-6 text-[9px] font-black tracking-[0.5em] uppercase gradient-text bg-emerald-500/10 rounded-full border border-emerald-500/30">
            CANLI ETKİ
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter uppercase text-glow">
            Gerçek Zamanlı <span className="gradient-text">Dönüşüm</span>
          </h2>
          <p className="text-base text-white/60 max-w-2xl mx-auto">
            Platformumuzda şu anda gerçekleşen sürdürülebilirlik etkisini canlı olarak izleyin
          </p>
        </div>

        {/* Main Impact Card */}
        <div className="glass-card p-8 md:p-10 rounded-3xl border-white/10 mb-12 reveal overflow-hidden relative" style={{ position: 'relative', zIndex: 10, width: '100%', transform: 'translateZ(0)', backfaceVisibility: 'hidden' }}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" style={{ pointerEvents: 'none', zIndex: 0 }} />
          
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center relative" style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '100%' }}>
            <div style={{ position: 'relative', zIndex: 10, width: '100%' }}>
              <div className="flex items-center gap-3 mb-4 md:mb-6">
                <div className="w-3 h-3 md:w-4 md:h-4 bg-emerald-400 rounded-full animate-pulse relative flex-shrink-0">
                  <div className="w-3 h-3 md:w-4 md:h-4 bg-emerald-400 rounded-full animate-ping absolute inset-0" />
                </div>
                <span className="text-[9px] md:text-[10px] font-black text-emerald-400 uppercase tracking-[0.3em] whitespace-nowrap">CANLI VERİ</span>
              </div>
              <h3 className="text-4xl md:text-5xl lg:text-7xl font-black gradient-text mb-3 md:mb-4 leading-tight break-words">
                {(animatedValues.totalReduction / 1000000).toFixed(2)}M+
              </h3>
              <p className="text-base md:text-lg text-white/70 mb-4 md:mb-6 font-medium break-words">
                Kilogram Karbon Azaltımı
              </p>
              <div className="flex flex-wrap items-center gap-3 md:gap-4">
                <div className="px-3 py-2 md:px-4 md:py-2 bg-emerald-500/20 rounded-xl border border-emerald-500/30 flex-shrink-0">
                  <div className="text-xl md:text-2xl font-black text-emerald-400 whitespace-nowrap">{Math.floor(animatedValues.activeUsers).toLocaleString()}</div>
                  <div className="text-[8px] md:text-[9px] text-white/50 uppercase tracking-widest whitespace-nowrap">Aktif Kullanıcı</div>
                </div>
                <div className="px-3 py-2 md:px-4 md:py-2 bg-sky-500/20 rounded-xl border border-sky-500/30 flex-shrink-0">
                  <div className="text-xl md:text-2xl font-black text-sky-400 whitespace-nowrap">{animatedValues.countries}</div>
                  <div className="text-[8px] md:text-[9px] text-white/50 uppercase tracking-widest whitespace-nowrap">Ülke</div>
                </div>
              </div>
            </div>

            <div className="relative flex-shrink-0" style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '100%' }}>
              <div className="aspect-square rounded-2xl md:rounded-3xl overflow-hidden relative min-h-[200px] md:min-h-[300px] w-full max-w-full">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 via-sky-500/20 to-teal-500/20 animate-pulse" style={{ pointerEvents: 'none' }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-5xl md:text-6xl mb-3 md:mb-4 animate-float">🌳</div>
                    <div className="text-2xl md:text-3xl font-black text-white whitespace-nowrap">
                      {Math.floor(animatedValues.treesPlanted / 1000)}K+
                    </div>
                    <div className="text-xs md:text-sm text-white/60 uppercase tracking-widest whitespace-nowrap">Dikilen Ağaç</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Impact Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 reveal" style={{ position: 'relative', zIndex: 10, width: '100%', transform: 'translateZ(0)', backfaceVisibility: 'hidden' }}>
          {[
            { 
              icon: '⚡', 
              label: 'Enerji Tasarrufu', 
              value: '2.4M', 
              unit: 'kWh',
              color: 'emerald',
              trend: '+12%'
            },
            { 
              icon: '💧', 
              label: 'Su Tasarrufu', 
              value: '847K', 
              unit: 'Litre',
              color: 'sky',
              trend: '+8%'
            },
            { 
              icon: '♻️', 
              label: 'Geri Dönüşüm', 
              value: '156K', 
              unit: 'kg',
              color: 'teal',
              trend: '+15%'
            },
            { 
              icon: '🌿', 
              label: 'Sürdürülebilir Seçim', 
              value: '892K', 
              unit: 'Adet',
              color: 'emerald',
              trend: '+22%'
            },
          ].map((metric, i) => (
            <div 
              key={i}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onOpenCalculator();
              }}
              className="glass-card p-5 md:p-6 rounded-2xl border-white/10 group hover:scale-[1.02] transition-all duration-300 cursor-pointer relative overflow-hidden"
              style={{ 
                animationDelay: `${i * 0.1}s`, 
                pointerEvents: 'auto', 
                position: 'relative', 
                zIndex: 10, 
                minHeight: '180px', 
                width: '100%', 
                transform: 'translateZ(0)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden'
              }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${
                metric.color === 'emerald' ? 'from-emerald-500/20 to-emerald-600/10' :
                metric.color === 'sky' ? 'from-sky-500/20 to-sky-600/10' :
                'from-teal-500/20 to-teal-600/10'
              } opacity-0 group-hover:opacity-100 transition-opacity`} style={{ pointerEvents: 'none' }} />
              
              <div className="relative z-10" style={{ position: 'relative', zIndex: 10 }}>
                <div className="text-3xl md:text-4xl mb-3 md:mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                  {metric.icon}
                </div>
                <div className="text-2xl md:text-3xl font-black gradient-text mb-2">
                  {metric.value}
                </div>
                <div className="text-[8px] md:text-[9px] text-white/40 uppercase tracking-widest mb-2 md:mb-3">
                  {metric.unit}
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-xs text-white/60 font-bold">
                    {metric.label}
                  </div>
                  <div className="px-2 py-1 bg-emerald-500/20 rounded-lg border border-emerald-500/30">
                    <span className="text-[8px] font-black text-emerald-400">{metric.trend}</span>
                  </div>
                </div>
              </div>

              <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100 transition-opacity" style={{ pointerEvents: 'none' }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LiveImpact;

