
import React, { useState, useEffect, useRef } from 'react';

interface BlogPost {
  title: string;
  category: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  views: number;
}

const Blog: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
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

  const posts: BlogPost[] = [
    {
      title: "Evde Enerji Tasarrufu için 10 Modern Yöntem",
      category: "Enerji",
      readTime: "4 dk",
      image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=1200",
      excerpt: "Akıllı cihazlar ve yalıtım çözümleriyle karbon ayak izinizi evinizden başlayarak azaltın.",
      content: "Enerji tasarrufu sadece faturayı düşürmekle kalmaz, aynı zamanda evinizin karbon ayak izini de minimize eder. İşte 10 yöntem: 1. Akıllı termostat kullanımıyla ısıtma verimliliğini artırın. 2. Eski akkor lambaları LED ampullerle değiştirin. 3. Pencere kenarlarındaki hava sızıntılarını yalıtım bantlarıyla kapatın. 4. Kullanılmayan elektronik cihazları prizden çekerek 'vampir yükü'nü engelleyin. 5. Çamaşır ve bulaşık makinelerini tam dolmadan çalıştırmayın. 6. Güneş enerjili dış mekan aydınlatmalarına geçin. 7. Su ısıtıcınızın sıcaklığını 60 derecenin üzerine çıkarmayın. 8. Çatı yalıtımını kontrol ederek kışın ısı kaybını önleyin. 9. Kalın perdeler kullanarak iç mekan sıcaklığını koruyun. 10. Enerji sınıfı yüksek (A+++) beyaz eşyalar tercih edin.",
      date: "24 Mayıs 2024",
      author: "GreenTrack Editör",
      views: 1247
    },
    {
      title: "Dijital Kirlilik: E-postaların Çevresel Maliyeti",
      category: "Dijital",
      readTime: "6 dk",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200",
      excerpt: "Her e-posta karbon yayar mı? Dijital alışkanlıklarımızı gezegen için nasıl optimize ederiz?",
      content: "Dijital dünya görünmez olsa da somut bir karbon maliyetine sahiptir. Bir e-postanın saklanması ve iletilmesi ortalama 4 gram CO2 salınımına neden olur; bu rakam ekli dosyalarla 50 grama kadar çıkabilir. Dijital temizlik yaparak bu etkiyi azaltabiliriz: Öncelikle gereksiz bültenlerden aboneliğinizi iptal edin. Okunmayan e-postaları düzenli olarak silin. Bulut depolama alanlarınızdaki kopya dosyaları temizleyin. Video konferanslarda gerekmedikçe kameranızı kapatmak veri akışını ve dolayısıyla enerji tüketimini %96 oranında azaltabilir. Unutmayın, silinen her e-posta, veri merkezlerinde daha az enerji tüketilmesi demektir.",
      date: "22 Mayıs 2024",
      author: "GreenTrack Editör",
      views: 892
    },
    {
      title: "Yarının Şehirleri: Sürdürülebilir Ulaşım",
      category: "Mobilite",
      readTime: "5 dk",
      image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=1200",
      excerpt: "Elektrikli araçlar ve toplu taşıma entegrasyonu ile sıfır emisyonlu ulaşım artık hayal değil.",
      content: "Ulaşım sektörü, küresel emisyonların yaklaşık %16'sından sorumludur. Şehir içi ulaşımı sürdürülebilir hale getirmek, yaşanabilir bir gelecek için şarttır. Elektrikli otobüs filolarının yaygınlaşması, bisiklet yollarının güvenli hale getirilmesi ve '15 dakikalık şehir' konsepti bu dönüşümün temel taşlarıdır. Bireysel olarak elektrikli araçlara geçiş yapmak karbon salınımınızı önemli ölçüde düşürürken, paylaşımlı araç kullanımı ve raylı sistemlerin tercih edilmesi toplu faydayı maksimize eder. Geleceğin şehirlerinde trafik değil, yeşil koridorlar ve sessiz, temiz bir mobilite hakim olacak.",
      date: "20 Mayıs 2024",
      author: "GreenTrack Editör",
      views: 1563
    }
  ];

  return (
    <section id="blog" ref={sectionRef} className="py-32 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className={`flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6 reveal ${isVisible ? 'active' : ''}`}>
          <div className="max-w-2xl">
            <div className="inline-block px-5 py-2.5 mb-6 text-[9px] font-black tracking-[0.5em] uppercase gradient-text bg-sky-500/10 rounded-full border border-sky-500/30">
              BİLGİ MERKEZİ
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter uppercase text-glow">
              Karbon <span className="gradient-text">Blog</span>
            </h2>
            <p className="text-base text-white/60 font-medium leading-relaxed">
              Sürdürülebilirlik dünyasından en güncel haberler, pratik rehberler ve uzman görüşleri.
            </p>
          </div>
          <button 
            onClick={() => {
              // Blog section'ın altına scroll yap
              window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
            }}
            className="px-10 py-4 glass-card text-white text-xs font-black rounded-2xl hover:bg-white/10 uppercase tracking-widest transition-all border-white/10 hover:border-emerald-500/30 cursor-pointer"
          >
            Tümünü Gör →
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8 reveal">
          {posts.map((post, i) => (
            <div 
              key={i} 
              className={`glass-card group rounded-3xl border-white/10 overflow-hidden flex flex-col h-full transition-all duration-700 hover:scale-[1.02] cursor-pointer ${
                isVisible ? 'active' : ''
              }`}
              style={{ animationDelay: `${i * 0.15}s` }}
              onClick={() => setSelectedPost(post)}
            >
              <div className="h-64 w-full overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a17] via-transparent to-transparent z-10 opacity-80" />
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-1000 ease-out grayscale-[30%] group-hover:grayscale-0" 
                  loading="lazy"
                />
                <div className="absolute top-6 left-6 z-20 flex items-center gap-2">
                  <span className="px-3 py-1.5 glass-card rounded-xl text-[8px] font-black text-emerald-400 uppercase tracking-widest border border-emerald-500/30 backdrop-blur-xl">
                    {post.category}
                  </span>
                </div>
                <div className="absolute bottom-6 left-6 z-20 flex items-center gap-4 text-[9px] text-white/60 font-bold">
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {post.readTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    {post.views}
                  </span>
                </div>
                <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              
              <div className="p-8 flex flex-col flex-1 relative z-20">
                <div className="text-[9px] font-black text-white/30 uppercase tracking-[0.3em] mb-4">
                  {post.date}
                </div>
                <h3 className="text-2xl font-black text-white mb-4 tracking-tight leading-tight group-hover:gradient-text transition-all uppercase">
                  {post.title}
                </h3>
                <p className="text-sm text-white/50 leading-relaxed font-medium mb-6 flex-1">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-xs">
                      🌿
                    </div>
                    <span className="text-[9px] font-black text-white/60 uppercase">{post.author}</span>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-400 group-hover:gap-3 transition-all">
                    <span className="text-[10px] font-black uppercase tracking-widest">Devamını Oku</span>
                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Enhanced Blog Detail Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-3xl" onClick={() => setSelectedPost(null)}></div>
          <div className="relative w-full max-w-4xl bg-[#0a1a17] rounded-3xl border border-white/10 overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto">
            {/* Hero Image */}
            <div className="relative h-80 w-full">
              <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a17] via-[#0a1a17]/80 to-transparent" />
              <button 
                onClick={() => setSelectedPost(null)}
                className="absolute top-6 right-6 w-12 h-12 rounded-full glass-card border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all z-30 hover:scale-110"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="absolute bottom-8 left-10 z-20 max-w-3xl">
                <span className="px-4 py-2 bg-emerald-500 text-slate-950 rounded-xl text-[9px] font-black uppercase tracking-widest mb-4 inline-block">
                  {selectedPost.category}
                </span>
                <h3 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter leading-tight mb-4">
                  {selectedPost.title}
                </h3>
                <div className="flex items-center gap-6 text-sm text-white/60">
                  <span>{selectedPost.readTime} okuma</span>
                  <span>•</span>
                  <span>{selectedPost.views} görüntüleme</span>
                  <span>•</span>
                  <span>{selectedPost.date}</span>
                </div>
              </div>
            </div>
            
            {/* Content */}
            <div className="p-12">
              <div className="prose prose-invert max-w-none mb-10">
                <p className="text-white/70 text-base leading-relaxed font-medium">
                  {selectedPost.content}
                </p>
              </div>
              
              {/* Author & Actions */}
              <div className="pt-8 border-t border-white/10 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-xl">
                    🌿
                  </div>
                  <div>
                    <div className="text-sm font-black text-white uppercase">{selectedPost.author}</div>
                    <div className="text-xs text-white/40">İçerik Editörü</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button className="px-6 py-3 glass-card rounded-xl text-xs font-black text-white uppercase tracking-widest hover:bg-white/10 transition-all">
                    Paylaş
                  </button>
                  <button 
                    onClick={() => setSelectedPost(null)}
                    className="px-6 py-3 bg-emerald-500 text-slate-950 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-emerald-400 transition-all"
                  >
                    Kapat
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Blog;
