
import React, { useState } from 'react';

interface ChallengeSystemProps {
  onJoin?: (challengeId: string) => void;
}

const ChallengeSystem: React.FC<ChallengeSystemProps> = ({ onJoin }) => {
  const [activeTab, setActiveTab] = useState<'weekly' | 'monthly' | 'global'>('weekly');

  const weeklyChallenges = [
    {
      id: 'w1',
      title: 'Sıfır Araba Haftası',
      description: 'Bu hafta hiç araba kullanmadan ulaşım sağlayın',
      participants: 1247,
      reward: 500,
      progress: 45,
      icon: '🚲',
      color: 'emerald'
    },
    {
      id: 'w2',
      title: 'Vegan Hafta',
      description: '7 gün boyunca vegan beslenme',
      participants: 892,
      reward: 300,
      progress: 67,
      icon: '🥗',
      color: 'sky'
    },
    {
      id: 'w3',
      title: 'Enerji Tasarrufu',
      description: 'Günlük enerji tüketimini %30 azalt',
      participants: 2156,
      reward: 400,
      progress: 52,
      icon: '⚡',
      color: 'teal'
    }
  ];

  const monthlyChallenges = [
    {
      id: 'm1',
      title: 'Karbon Nötr Ay',
      description: 'Aylık karbon ayak izinizi sıfırlayın',
      participants: 342,
      reward: 2000,
      progress: 28,
      icon: '🌍',
      color: 'emerald'
    },
    {
      id: 'm2',
      title: 'Sürdürülebilir Alışveriş',
      description: 'Sadece sürdürülebilir markalardan alışveriş yapın',
      participants: 567,
      reward: 1500,
      progress: 41,
      icon: '🛍️',
      color: 'sky'
    }
  ];

  const globalChallenges = [
    {
      id: 'g1',
      title: '1 Milyon Ağaç',
      description: 'Topluluk olarak 1 milyon ağaç dikme hedefi',
      participants: 12478,
      reward: 10000,
      progress: 73,
      icon: '🌳',
      color: 'emerald'
    }
  ];

  const challenges = activeTab === 'weekly' ? weeklyChallenges : activeTab === 'monthly' ? monthlyChallenges : globalChallenges;

  return (
    <section id="challenges" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 reveal">
          <div className="inline-block px-5 py-2.5 mb-6 text-[9px] font-black tracking-[0.5em] uppercase gradient-text bg-emerald-500/10 rounded-full border border-emerald-500/30">
            YARIŞMALAR
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter uppercase text-glow">
            <span className="gradient-text">Meydan Oku</span>, Kazan, Dönüştür
          </h2>
          <p className="text-base text-white/60 max-w-2xl mx-auto">
            Haftalık, aylık ve global yarışmalara katıl, ödüller kazan ve gezegeni koru
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-12 reveal">
          {[
            { id: 'weekly', label: 'Haftalık', icon: '📅' },
            { id: 'monthly', label: 'Aylık', icon: '🗓️' },
            { id: 'global', label: 'Global', icon: '🌍' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setActiveTab(tab.id as any);
              }}
              className={`px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all duration-500 cursor-pointer relative z-10 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-emerald-500 to-emerald-400 text-slate-950 shadow-2xl shadow-emerald-500/30 scale-105'
                  : 'glass-card text-white/50 hover:text-white hover:bg-white/5'
              }`}
              style={{ pointerEvents: 'auto' }}
            >
              <span className="flex items-center gap-2">
                <span className="text-xl">{tab.icon}</span>
                {tab.label}
              </span>
            </button>
          ))}
        </div>

        {/* Challenges Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 reveal">
          {challenges.map((challenge) => (
            <div
              key={challenge.id}
              className="glass-card p-8 rounded-3xl border-white/10 relative overflow-hidden group hover:border-emerald-500/30 transition-all duration-500 cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (onJoin) onJoin(challenge.id);
              }}
              style={{ pointerEvents: 'auto' }}
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-${challenge.color}-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2`} />
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div className="text-5xl">{challenge.icon}</div>
                  <div className="text-right">
                    <div className="text-2xl font-black gradient-text">+{challenge.reward}</div>
                    <div className="text-[8px] text-white/40 uppercase tracking-widest">GT</div>
                  </div>
                </div>

                <h3 className="text-xl font-black text-white mb-3 uppercase tracking-tight">
                  {challenge.title}
                </h3>
                <p className="text-sm text-white/60 mb-6 font-medium leading-relaxed">
                  {challenge.description}
                </p>

                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[9px] font-black text-white/40 uppercase tracking-widest">
                      İlerleme
                    </span>
                    <span className="text-[9px] font-black text-emerald-400">
                      %{challenge.progress}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-1000`}
                      style={{ width: `${challenge.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-xs">
                      👥
                    </div>
                    <span className="text-xs font-black text-white/60">
                      {challenge.participants.toLocaleString()}
                    </span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (onJoin) onJoin(challenge.id);
                    }}
                    className="px-5 py-2 bg-emerald-500/20 border border-emerald-500/30 rounded-xl text-[9px] font-black text-emerald-400 uppercase tracking-widest hover:bg-emerald-500/30 transition-all cursor-pointer"
                    style={{ pointerEvents: 'auto' }}
                  >
                    Katıl →
                  </button>
                </div>
              </div>

              <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChallengeSystem;


