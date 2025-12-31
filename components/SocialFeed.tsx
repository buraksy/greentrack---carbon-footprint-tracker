
import React, { useState } from 'react';

interface SocialFeedProps {
  onLike?: (postId: string) => void;
  onComment?: (postId: string, comment: string) => void;
}

const SocialFeed: React.FC<SocialFeedProps> = ({ onLike, onComment }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'achievements' | 'challenges' | 'tips'>('all');

  const posts = [
    {
      id: '1',
      type: 'achievement',
      user: { name: 'Zeynep Yıldırım', avatar: '🎓', verified: true },
      content: 'Bugün "Karbon Nötr" rozetini kazandım! 🌍',
      image: '🌳',
      stats: { likes: 124, comments: 23, shares: 8 },
      timestamp: '2 saat önce',
      badge: '🌍'
    },
    {
      id: '2',
      type: 'challenge',
      user: { name: 'Mert Kaya', avatar: '🏢', verified: true },
      content: 'Sıfır Araba Haftası yarışmasına katıldım! 🚲',
      image: '🚲',
      stats: { likes: 89, comments: 15, shares: 12 },
      timestamp: '5 saat önce',
      challenge: 'Sıfır Araba Haftası'
    },
    {
      id: '3',
      type: 'tips',
      user: { name: 'Elif Demir', avatar: '🌿', verified: false },
      content: 'Evde enerji tasarrufu için 5 pratik ipucu paylaşıyorum! 💡',
      image: '💡',
      stats: { likes: 256, comments: 42, shares: 67 },
      timestamp: '1 gün önce',
      tips: ['LED ampul kullanın', 'Termostatı 1°C düşürün', 'Güneş panelleri düşünün']
    },
    {
      id: '4',
      type: 'achievement',
      user: { name: 'Can Özkan', avatar: '👨‍💻', verified: false },
      content: '100 günlük seri tamamladım! 🔥',
      image: '🔥',
      stats: { likes: 312, comments: 56, shares: 34 },
      timestamp: '1 gün önce',
      badge: '🔥'
    }
  ];

  const filteredPosts = activeFilter === 'all' 
    ? posts 
    : posts.filter(p => p.type === activeFilter);

  return (
    <section id="social-feed" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-4xl">
        <div className="text-center mb-16 reveal">
          <div className="inline-block px-5 py-2.5 mb-6 text-[9px] font-black tracking-[0.5em] uppercase gradient-text bg-purple-500/10 rounded-full border border-purple-500/30">
            TOPLULUK AKIŞI
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter uppercase text-glow">
            Topluluktan <span className="gradient-text">İlham Al</span>
          </h2>
          <p className="text-base text-white/60 max-w-2xl mx-auto">
            Diğer kullanıcıların başarılarını görün, ipuçları alın ve ilham verin
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 reveal">
          {[
            { id: 'all', label: 'Tümü', icon: '📱' },
            { id: 'achievements', label: 'Başarılar', icon: '🏆' },
            { id: 'challenges', label: 'Yarışmalar', icon: '🎯' },
            { id: 'tips', label: 'İpuçları', icon: '💡' }
          ].map(filter => (
            <button
              key={filter.id}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setActiveFilter(filter.id as any);
              }}
              className={`px-5 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                activeFilter === filter.id
                  ? 'bg-gradient-to-r from-purple-500 to-purple-400 text-slate-950 shadow-xl shadow-purple-500/30 scale-105'
                  : 'glass-card text-white/50 hover:text-white hover:bg-white/5'
              }`}
              style={{ pointerEvents: 'auto' }}
            >
              <span className="flex items-center gap-2">
                <span>{filter.icon}</span>
                {filter.label}
              </span>
            </button>
          ))}
        </div>

        {/* Feed */}
        <div className="space-y-6 reveal">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              className="glass-card p-8 rounded-3xl border-white/10 hover:border-purple-500/30 transition-all duration-500 group"
            >
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 flex items-center justify-center text-3xl">
                  {post.user.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-base font-black text-white">
                      {post.user.name}
                    </h4>
                    {post.user.verified && (
                      <div className="w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-slate-950" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <p className="text-[9px] text-white/40 uppercase tracking-widest">
                    {post.timestamp}
                  </p>
                </div>
                {post.badge && (
                  <div className="text-4xl transform group-hover:scale-125 group-hover:rotate-12 transition-transform">
                    {post.badge}
                  </div>
                )}
              </div>

              {/* Content */}
              <p className="text-base text-white/80 mb-6 font-medium leading-relaxed">
                {post.content}
              </p>

              {/* Image/Visual */}
              <div className="mb-6">
                <div className="w-full h-64 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 flex items-center justify-center text-8xl">
                  {post.image}
                </div>
              </div>

              {/* Tips (if available) */}
              {post.tips && (
                <div className="mb-6 p-5 bg-white/5 rounded-xl border border-white/5">
                  <h5 className="text-xs font-black text-white uppercase tracking-widest mb-3">
                    💡 İpuçları
                  </h5>
                  <ul className="space-y-2">
                    {post.tips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-white/70">
                        <span className="text-emerald-400 mt-1">✓</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Stats */}
              <div className="flex items-center justify-between pt-6 border-t border-white/5">
                <div className="flex items-center gap-6">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (onLike) onLike(post.id);
                    }}
                    className="flex items-center gap-2 text-white/60 hover:text-emerald-400 transition-colors cursor-pointer"
                    style={{ pointerEvents: 'auto' }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <span className="text-xs font-black">{post.stats.likes}</span>
                  </button>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (onComment) onComment(post.id, '');
                    }}
                    className="flex items-center gap-2 text-white/60 hover:text-sky-400 transition-colors cursor-pointer"
                    style={{ pointerEvents: 'auto' }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <span className="text-xs font-black">{post.stats.comments}</span>
                  </button>
                  <button
                    className="flex items-center gap-2 text-white/60 hover:text-purple-400 transition-colors cursor-pointer"
                    style={{ pointerEvents: 'auto' }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342c-.4 0-.816-.04-1.236-.11C5.406 13.006 5 12.473 5 12s.406-1.006 1.448-1.232c.42-.07.836-.11 1.236-.11.4 0 .816.04 1.236.11C9.594 10.994 10 11.527 10 12s-.406 1.006-1.448 1.232c-.42.07-.836.11-1.236.11zm5.316 0c-.4 0-.816-.04-1.236-.11C13.406 13.006 13 12.473 13 12s.406-1.006 1.448-1.232c.42-.07.836-.11 1.236-.11.4 0 .816.04 1.236.11C17.594 10.994 18 11.527 18 12s-.406 1.006-1.448 1.232c-.42.07-.836.11-1.236.11z" />
                    </svg>
                    <span className="text-xs font-black">{post.stats.shares}</span>
                  </button>
                </div>
                <button
                  className="px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-xl text-[9px] font-black text-purple-400 uppercase tracking-widest hover:bg-purple-500/30 transition-all cursor-pointer"
                  style={{ pointerEvents: 'auto' }}
                >
                  Paylaş
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialFeed;


