
import React, { useState } from 'react';

interface AchievementGalleryProps {
  userBadges?: string[];
}

const AchievementGallery: React.FC<AchievementGalleryProps> = ({ userBadges = [] }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const allAchievements = [
    { id: 'eco-warrior', name: 'Eko Savaşçı', icon: '🛡️', category: 'Çevresel', rarity: 'legendary', description: '1000kg CO₂ azaltımı', unlocked: userBadges.includes('Eko Savaşçı') },
    { id: 'tree-planter', name: 'Ağaç Dikici', icon: '🌳', category: 'Çevresel', rarity: 'epic', description: '10 ağaç dikimi', unlocked: userBadges.includes('Ağaç Dikici') },
    { id: 'bike-master', name: 'Bisiklet Ustası', icon: '🚲', category: 'Ulaşım', rarity: 'rare', description: '100km bisiklet', unlocked: userBadges.includes('Bisiklet Ustası') },
    { id: 'vegan-hero', name: 'Vegan Kahraman', icon: '🥗', category: 'Beslenme', rarity: 'epic', description: '30 gün vegan', unlocked: userBadges.includes('Vegan Kahraman') },
    { id: 'energy-saver', name: 'Enerji Tasarrufçusu', icon: '⚡', category: 'Enerji', rarity: 'rare', description: '%50 enerji tasarrufu', unlocked: userBadges.includes('Enerji Tasarrufçusu') },
    { id: 'zero-waste', name: 'Sıfır Atık', icon: '♻️', category: 'Çevresel', rarity: 'legendary', description: '1 ay sıfır atık', unlocked: userBadges.includes('Sıfır Atık') },
    { id: 'community-leader', name: 'Topluluk Lideri', icon: '👑', category: 'Sosyal', rarity: 'legendary', description: '100 kişiyi davet et', unlocked: userBadges.includes('Topluluk Lideri') },
    { id: 'streak-master', name: 'Seri Ustası', icon: '🔥', category: 'Sosyal', rarity: 'epic', description: '100 gün seri', unlocked: userBadges.includes('Seri Ustası') },
    { id: 'carbon-neutral', name: 'Karbon Nötr', icon: '🌍', category: 'Çevresel', rarity: 'legendary', description: 'Aylık karbon nötr', unlocked: userBadges.includes('Karbon Nötr') },
    { id: 'early-adopter', name: 'Erken Kullanıcı', icon: '⭐', category: 'Özel', rarity: 'rare', description: 'İlk 1000 kullanıcı', unlocked: userBadges.includes('Erken Kullanıcı') },
    { id: 'educator', name: 'Eğitmen', icon: '📚', category: 'Sosyal', rarity: 'rare', description: '10 blog yazısı', unlocked: userBadges.includes('Eğitmen') },
    { id: 'champion', name: 'Şampiyon', icon: '🏆', category: 'Sosyal', rarity: 'legendary', description: 'Liderlik tablosu #1', unlocked: userBadges.includes('Şampiyon') }
  ];

  const categories = ['all', 'Çevresel', 'Ulaşım', 'Beslenme', 'Enerji', 'Sosyal', 'Özel'];
  const filteredAchievements = selectedCategory === 'all' 
    ? allAchievements 
    : allAchievements.filter(a => a.category === selectedCategory);

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return 'from-amber-500/30 to-amber-600/20 border-amber-500/40';
      case 'epic': return 'from-purple-500/30 to-purple-600/20 border-purple-500/40';
      case 'rare': return 'from-blue-500/30 to-blue-600/20 border-blue-500/40';
      default: return 'from-emerald-500/30 to-emerald-600/20 border-emerald-500/40';
    }
  };

  return (
    <section id="achievements" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 reveal">
          <div className="inline-block px-5 py-2.5 mb-6 text-[9px] font-black tracking-[0.5em] uppercase gradient-text bg-amber-500/10 rounded-full border border-amber-500/30">
            ROZET GALERİSİ
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter uppercase text-glow">
            Başarılarınızı <span className="gradient-text">Sergileyin</span>
          </h2>
          <p className="text-base text-white/60 max-w-2xl mx-auto">
            Kazandığınız rozetleri keşfedin ve yeni hedefler belirleyin
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 reveal">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setSelectedCategory(cat);
              }}
              className={`px-5 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-xl shadow-amber-500/30 scale-105'
                  : 'glass-card text-white/50 hover:text-white hover:bg-white/5'
              }`}
              style={{ pointerEvents: 'auto' }}
            >
              {cat === 'all' ? 'Tümü' : cat}
            </button>
          ))}
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 reveal">
          {filteredAchievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`glass-card p-6 rounded-3xl border relative overflow-hidden group transition-all duration-500 cursor-pointer ${
                achievement.unlocked 
                  ? `bg-gradient-to-br ${getRarityColor(achievement.rarity)} hover:scale-105` 
                  : 'border-white/5 bg-white/5 opacity-50 grayscale'
              }`}
            >
              {achievement.unlocked && (
                <div className="absolute top-2 right-2 w-3 h-3 bg-emerald-400 rounded-full animate-pulse shadow-lg shadow-emerald-500/50" />
              )}
              
              <div className="text-center">
                <div className="text-6xl mb-4 transform group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500">
                  {achievement.icon}
                </div>
                <h3 className="text-lg font-black text-white mb-2 uppercase tracking-tight">
                  {achievement.name}
                </h3>
                <p className="text-[9px] text-white/50 mb-3 font-medium">
                  {achievement.description}
                </p>
                <div className="flex items-center justify-center gap-2">
                  <span className={`px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest ${
                    achievement.rarity === 'legendary' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                    achievement.rarity === 'epic' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' :
                    achievement.rarity === 'rare' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                    'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  }`}>
                    {achievement.rarity === 'legendary' ? 'Efsanevi' :
                     achievement.rarity === 'epic' ? 'Epik' :
                     achievement.rarity === 'rare' ? 'Nadir' : 'Yaygın'}
                  </span>
                </div>
                {!achievement.unlocked && (
                  <div className="mt-4 pt-4 border-t border-white/5">
                    <span className="text-[8px] text-white/30 uppercase tracking-widest">
                      🔒 Kilitli
                    </span>
                  </div>
                )}
              </div>

              <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 glass-card p-8 rounded-3xl border-white/10 reveal">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-4xl font-black gradient-text mb-2">
                {allAchievements.filter(a => a.unlocked).length}
              </div>
              <div className="text-[9px] text-white/40 uppercase tracking-widest">
                Kazanılan Rozet
              </div>
            </div>
            <div>
              <div className="text-4xl font-black text-amber-400 mb-2">
                {allAchievements.filter(a => a.rarity === 'legendary' && a.unlocked).length}
              </div>
              <div className="text-[9px] text-white/40 uppercase tracking-widest">
                Efsanevi Rozet
              </div>
            </div>
            <div>
              <div className="text-4xl font-black text-purple-400 mb-2">
                {allAchievements.filter(a => a.rarity === 'epic' && a.unlocked).length}
              </div>
              <div className="text-[9px] text-white/40 uppercase tracking-widest">
                Epik Rozet
              </div>
            </div>
            <div>
              <div className="text-4xl font-black text-blue-400 mb-2">
                {Math.round((allAchievements.filter(a => a.unlocked).length / allAchievements.length) * 100)}%
              </div>
              <div className="text-[9px] text-white/40 uppercase tracking-widest">
                Tamamlanma
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementGallery;


