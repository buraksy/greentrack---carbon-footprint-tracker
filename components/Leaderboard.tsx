
import React, { useState, useEffect } from 'react';

interface LeaderboardProps {
  currentUserId?: string;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ currentUserId }) => {
  const [activePeriod, setActivePeriod] = useState<'daily' | 'weekly' | 'monthly' | 'alltime'>('weekly');
  const [leaderboard, setLeaderboard] = useState<any[]>([]);

  useEffect(() => {
    // Simulated leaderboard data
    const generateLeaderboard = () => {
      return Array.from({ length: 20 }, (_, i) => ({
        id: `user-${i + 1}`,
        name: ['Zeynep', 'Mert', 'Elif', 'Can', 'Ayşe', 'Burak', 'Deniz', 'Emre'][i % 8] + ' ' + ['Yıldırım', 'Kaya', 'Demir', 'Özkan', 'Şahin', 'Aydın', 'Yılmaz', 'Çelik'][i % 8],
        avatar: ['🎓', '🏢', '🌿', '👨‍💻', '👩‍🔬', '🚀', '🌍', '⭐'][i % 8],
        impact: Math.floor(Math.random() * 5000) + 1000,
        rank: i + 1,
        change: i < 3 ? Math.floor(Math.random() * 3) + 1 : Math.floor(Math.random() * 5) - 2,
        badges: Math.floor(Math.random() * 15) + 5
      })).sort((a, b) => b.impact - a.impact);
    };

    setLeaderboard(generateLeaderboard());
  }, [activePeriod]);

  const topThree = leaderboard.slice(0, 3);
  const rest = leaderboard.slice(3);

  return (
    <section id="leaderboard" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 reveal">
          <div className="inline-block px-5 py-2.5 mb-6 text-[9px] font-black tracking-[0.5em] uppercase gradient-text bg-amber-500/10 rounded-full border border-amber-500/30">
            LİDERLİK TABLOSU
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter uppercase text-glow">
            En İyi <span className="gradient-text">Performanslar</span>
          </h2>
          <p className="text-base text-white/60 max-w-2xl mx-auto">
            Topluluk içindeki sıralamanızı görün ve zirveye çıkın
          </p>
        </div>

        {/* Period Selector */}
        <div className="flex justify-center gap-4 mb-12 reveal">
          {[
            { id: 'daily', label: 'Günlük', icon: '📅' },
            { id: 'weekly', label: 'Haftalık', icon: '🗓️' },
            { id: 'monthly', label: 'Aylık', icon: '📆' },
            { id: 'alltime', label: 'Tüm Zamanlar', icon: '🏆' }
          ].map(period => (
            <button
              key={period.id}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setActivePeriod(period.id as any);
              }}
              className={`px-5 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                activePeriod === period.id
                  ? 'bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-xl shadow-amber-500/30 scale-105'
                  : 'glass-card text-white/50 hover:text-white hover:bg-white/5'
              }`}
              style={{ pointerEvents: 'auto' }}
            >
              <span className="flex items-center gap-2">
                <span>{period.icon}</span>
                {period.label}
              </span>
            </button>
          ))}
        </div>

        {/* Top 3 Podium */}
        {topThree.length >= 3 && (
          <div className="grid grid-cols-3 gap-6 mb-12 reveal max-w-4xl mx-auto">
            {/* 2nd Place */}
            <div className="flex flex-col items-center mt-12">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-sky-500/30 to-sky-600/20 border-4 border-sky-500/40 flex items-center justify-center text-4xl mb-4 shadow-2xl shadow-sky-500/30">
                {topThree[1].avatar}
              </div>
              <div className="text-center mb-4">
                <div className="text-3xl font-black text-sky-400 mb-1">2</div>
                <div className="text-sm font-black text-white uppercase">{topThree[1].name}</div>
                <div className="text-xs text-white/60 font-bold">{topThree[1].impact.toLocaleString()}kg</div>
              </div>
              <div className="w-full h-32 bg-gradient-to-t from-sky-500/20 to-transparent rounded-t-2xl border border-sky-500/30"></div>
            </div>

            {/* 1st Place */}
            <div className="flex flex-col items-center">
              <div className="relative mb-2">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-3xl">👑</div>
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-500/30 to-amber-600/20 border-4 border-amber-500/40 flex items-center justify-center text-5xl shadow-2xl shadow-amber-500/50">
                  {topThree[0].avatar}
                </div>
              </div>
              <div className="text-center mb-4">
                <div className="text-4xl font-black gradient-text mb-1">1</div>
                <div className="text-base font-black text-white uppercase">{topThree[0].name}</div>
                <div className="text-sm text-white/60 font-bold">{topThree[0].impact.toLocaleString()}kg</div>
              </div>
              <div className="w-full h-40 bg-gradient-to-t from-amber-500/20 to-transparent rounded-t-2xl border border-amber-500/30"></div>
            </div>

            {/* 3rd Place */}
            <div className="flex flex-col items-center mt-16">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-teal-500/30 to-teal-600/20 border-4 border-teal-500/40 flex items-center justify-center text-4xl mb-4 shadow-2xl shadow-teal-500/30">
                {topThree[2].avatar}
              </div>
              <div className="text-center mb-4">
                <div className="text-3xl font-black text-teal-400 mb-1">3</div>
                <div className="text-sm font-black text-white uppercase">{topThree[2].name}</div>
                <div className="text-xs text-white/60 font-bold">{topThree[2].impact.toLocaleString()}kg</div>
              </div>
              <div className="w-full h-24 bg-gradient-to-t from-teal-500/20 to-transparent rounded-t-2xl border border-teal-500/30"></div>
            </div>
          </div>
        )}

        {/* Rest of Leaderboard */}
        <div className="glass-card p-8 rounded-3xl border-white/10 reveal max-w-4xl mx-auto">
          <div className="space-y-3">
            {rest.map((user, index) => (
              <div
                key={user.id}
                className={`p-5 rounded-2xl border flex items-center gap-4 transition-all duration-300 hover:border-emerald-500/30 ${
                  user.id === currentUserId 
                    ? 'bg-emerald-500/10 border-emerald-500/30' 
                    : 'bg-white/5 border-white/5'
                }`}
              >
                <div className="text-2xl font-black text-white/40 min-w-[40px] text-center">
                  {index + 4}
                </div>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 border border-emerald-500/30 flex items-center justify-center text-2xl">
                  {user.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-black text-white">
                      {user.name}
                    </h4>
                    {user.id === currentUserId && (
                      <span className="px-2 py-0.5 bg-emerald-500/20 border border-emerald-500/30 rounded-lg text-[8px] font-black text-emerald-400 uppercase">
                        Sen
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-white/60 font-bold">
                      {user.impact.toLocaleString()}kg CO₂
                    </span>
                    <span className="text-[9px] text-white/40">
                      {user.badges} Rozet
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  {user.change > 0 ? (
                    <div className="flex items-center gap-1 text-emerald-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                      </svg>
                      <span className="text-xs font-black">+{user.change}</span>
                    </div>
                  ) : user.change < 0 ? (
                    <div className="flex items-center gap-1 text-rose-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                      <span className="text-xs font-black">{user.change}</span>
                    </div>
                  ) : (
                    <span className="text-xs text-white/40">-</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Leaderboard;


