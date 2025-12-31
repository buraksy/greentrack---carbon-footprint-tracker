
import React, { useState } from 'react';

interface CarbonTimelineProps {
  userImpact?: number;
}

const CarbonTimeline: React.FC<CarbonTimelineProps> = ({ userImpact = 0 }) => {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('month');

  const generateTimelineData = () => {
    const periods = selectedPeriod === 'week' ? 7 : selectedPeriod === 'month' ? 30 : 365;
    return Array.from({ length: periods }, (_, i) => ({
      date: new Date(Date.now() - (periods - i - 1) * 24 * 60 * 60 * 1000),
      reduction: Math.floor(Math.random() * 50) + 10,
      activities: Math.floor(Math.random() * 5) + 1,
      badge: i % 7 === 0 ? ['🔥', '⭐', '🌿'][Math.floor(Math.random() * 3)] : null
    }));
  };

  const timelineData = generateTimelineData();
  const totalReduction = timelineData.reduce((sum, item) => sum + item.reduction, 0);

  return (
    <section id="timeline" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 reveal">
          <div className="inline-block px-5 py-2.5 mb-6 text-[9px] font-black tracking-[0.5em] uppercase gradient-text bg-teal-500/10 rounded-full border border-teal-500/30">
            KARBON GEÇMİŞİN
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter uppercase text-glow">
            İlerlemenin <span className="gradient-text">Zaman Çizelgesi</span>
          </h2>
          <p className="text-base text-white/60 max-w-2xl mx-auto">
            Karbon ayak izinizi azaltma yolculuğunuzu görselleştirin
          </p>
        </div>

        {/* Period Selector */}
        <div className="flex justify-center gap-4 mb-12 reveal">
          {[
            { id: 'week', label: 'Haftalık', icon: '📅' },
            { id: 'month', label: 'Aylık', icon: '🗓️' },
            { id: 'year', label: 'Yıllık', icon: '📆' }
          ].map(period => (
            <button
              key={period.id}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setSelectedPeriod(period.id as any);
              }}
              className={`px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all duration-500 cursor-pointer relative z-10 ${
                selectedPeriod === period.id
                  ? 'bg-gradient-to-r from-teal-500 to-teal-400 text-slate-950 shadow-2xl shadow-teal-500/30 scale-105'
                  : 'glass-card text-white/50 hover:text-white hover:bg-white/5'
              }`}
              style={{ pointerEvents: 'auto' }}
            >
              <span className="flex items-center gap-2">
                <span className="text-xl">{period.icon}</span>
                {period.label}
              </span>
            </button>
          ))}
        </div>

        {/* Summary Card */}
        <div className="glass-card p-8 rounded-3xl border-white/10 mb-12 reveal">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-black gradient-text mb-2">
                {totalReduction}kg
              </div>
              <div className="text-[9px] text-white/40 uppercase tracking-widest">
                Toplam Azaltım
              </div>
            </div>
            <div>
              <div className="text-5xl font-black text-teal-400 mb-2">
                {timelineData.length}
              </div>
              <div className="text-[9px] text-white/40 uppercase tracking-widest">
                Aktif Gün
              </div>
            </div>
            <div>
              <div className="text-5xl font-black text-emerald-400 mb-2">
                {Math.round(totalReduction / timelineData.length)}kg
              </div>
              <div className="text-[9px] text-white/40 uppercase tracking-widest">
                Günlük Ortalama
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Visualization */}
        <div className="glass-card p-10 rounded-3xl border-white/10 reveal overflow-x-auto">
          <div className="relative min-h-[400px]">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-500 via-teal-500 to-sky-500" />
            
            {/* Timeline Items */}
            <div className="space-y-8">
              {timelineData.map((item, i) => (
                <div key={i} className="relative pl-20">
                  {/* Dot */}
                  <div className="absolute left-6 top-2 w-4 h-4 bg-emerald-500 rounded-full border-4 border-[#0a1a17] shadow-lg shadow-emerald-500/50" />
                  
                  {/* Content */}
                  <div className="glass-card p-6 rounded-2xl border-white/5 hover:border-emerald-500/30 transition-all group">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="text-sm font-black text-white mb-1">
                          {item.date.toLocaleDateString('tr-TR', { 
                            day: 'numeric', 
                            month: 'long',
                            ...(selectedPeriod === 'year' && { year: 'numeric' })
                          })}
                        </div>
                        <div className="text-[9px] text-white/40 uppercase tracking-widest">
                          {item.activities} Aktivite Tamamlandı
                        </div>
                      </div>
                      {item.badge && (
                        <div className="text-3xl transform group-hover:scale-125 group-hover:rotate-12 transition-transform">
                          {item.badge}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="px-4 py-2 bg-emerald-500/20 rounded-xl border border-emerald-500/30">
                        <div className="text-2xl font-black text-emerald-400">
                          -{item.reduction}kg
                        </div>
                        <div className="text-[8px] text-white/40 uppercase tracking-widest">
                          CO₂ Azaltımı
                        </div>
                      </div>
                      <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-1000"
                          style={{ width: `${(item.reduction / 50) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CarbonTimeline;


