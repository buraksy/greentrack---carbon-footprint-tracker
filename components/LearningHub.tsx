
import React, { useState } from 'react';

interface LearningHubProps {
  onComplete?: (moduleId: string) => void;
}

const LearningHub: React.FC<LearningHubProps> = ({ onComplete }) => {
  const [selectedModule, setSelectedModule] = useState<string | null>(null);

  const modules = [
    {
      id: 'carbon-basics',
      title: 'Karbon Ayak İzi Temelleri',
      description: 'Karbon ayak izinin ne olduğunu ve nasıl hesaplandığını öğrenin',
      duration: '15 dk',
      level: 'Başlangıç',
      icon: '📚',
      color: 'emerald',
      lessons: [
        { id: 'l1', title: 'Karbon Ayak İzi Nedir?', completed: true },
        { id: 'l2', title: 'Hesaplama Yöntemleri', completed: true },
        { id: 'l3', title: 'Etki Faktörleri', completed: false }
      ]
    },
    {
      id: 'sustainable-living',
      title: 'Sürdürülebilir Yaşam',
      description: 'Günlük hayatınızda karbon ayak izinizi azaltmanın yolları',
      duration: '25 dk',
      level: 'Orta',
      icon: '🌿',
      color: 'sky',
      lessons: [
        { id: 'l1', title: 'Enerji Tasarrufu', completed: true },
        { id: 'l2', title: 'Ulaşım Seçenekleri', completed: false },
        { id: 'l3', title: 'Beslenme Alışkanlıkları', completed: false }
      ]
    },
    {
      id: 'renewable-energy',
      title: 'Yenilenebilir Enerji',
      description: 'Yenilenebilir enerji kaynakları ve kullanımı hakkında bilgi',
      duration: '30 dk',
      level: 'İleri',
      icon: '⚡',
      color: 'teal',
      lessons: [
        { id: 'l1', title: 'Güneş Enerjisi', completed: false },
        { id: 'l2', title: 'Rüzgar Enerjisi', completed: false },
        { id: 'l3', title: 'Geçiş Stratejileri', completed: false }
      ]
    },
    {
      id: 'circular-economy',
      title: 'Döngüsel Ekonomi',
      description: 'Atık yönetimi ve geri dönüşümün önemi',
      duration: '20 dk',
      level: 'Orta',
      icon: '♻️',
      color: 'amber',
      lessons: [
        { id: 'l1', title: 'Sıfır Atık Prensipleri', completed: false },
        { id: 'l2', title: 'Geri Dönüşüm Süreçleri', completed: false },
        { id: 'l3', title: 'Döngüsel Tasarım', completed: false }
      ]
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'emerald': return 'from-emerald-500/30 to-emerald-600/20 border-emerald-500/40';
      case 'sky': return 'from-sky-500/30 to-sky-600/20 border-sky-500/40';
      case 'teal': return 'from-teal-500/30 to-teal-600/20 border-teal-500/40';
      case 'amber': return 'from-amber-500/30 to-amber-600/20 border-amber-500/40';
      default: return 'from-emerald-500/30 to-emerald-600/20 border-emerald-500/40';
    }
  };

  return (
    <section id="learning-hub" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 reveal">
          <div className="inline-block px-5 py-2.5 mb-6 text-[9px] font-black tracking-[0.5em] uppercase gradient-text bg-indigo-500/10 rounded-full border border-indigo-500/30">
            ÖĞRENME MERKEZİ
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter uppercase text-glow">
            Bilgiyle <span className="gradient-text">Güçlen</span>
          </h2>
          <p className="text-base text-white/60 max-w-2xl mx-auto">
            İnteraktif modüllerle sürdürülebilirlik bilginizi artırın
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid md:grid-cols-2 gap-8 reveal">
          {modules.map((module) => (
            <div
              key={module.id}
              className={`glass-card p-8 rounded-3xl border relative overflow-hidden group hover:scale-[1.02] transition-all duration-500 cursor-pointer bg-gradient-to-br ${getColorClasses(module.color)}`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setSelectedModule(selectedModule === module.id ? null : module.id);
              }}
              style={{ pointerEvents: 'auto' }}
            >
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div className="text-6xl">{module.icon}</div>
                  <div className="text-right">
                    <div className="px-3 py-1 bg-white/10 rounded-lg border border-white/10 mb-2">
                      <span className="text-[8px] font-black text-white uppercase tracking-widest">
                        {module.level}
                      </span>
                    </div>
                    <div className="text-xs text-white/40 font-bold">
                      {module.duration}
                    </div>
                  </div>
                </div>

                <h3 className="text-2xl font-black text-white mb-3 uppercase tracking-tight">
                  {module.title}
                </h3>
                <p className="text-sm text-white/70 mb-6 font-medium leading-relaxed">
                  {module.description}
                </p>

                {/* Progress */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[9px] font-black text-white/40 uppercase tracking-widest">
                      İlerleme
                    </span>
                    <span className="text-[9px] font-black text-emerald-400">
                      {module.lessons.filter(l => l.completed).length} / {module.lessons.length}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-1000"
                      style={{ width: `${(module.lessons.filter(l => l.completed).length / module.lessons.length) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Lessons List */}
                {selectedModule === module.id && (
                  <div className="space-y-3 animate-in slide-in-from-bottom-5 duration-500">
                    {module.lessons.map((lesson) => (
                      <div
                        key={lesson.id}
                        className={`p-4 rounded-xl border flex items-center justify-between ${
                          lesson.completed 
                            ? 'bg-emerald-500/10 border-emerald-500/30' 
                            : 'bg-white/5 border-white/5'
                        }`}
                      >
                        <span className={`text-sm font-bold ${
                          lesson.completed ? 'text-emerald-400' : 'text-white/60'
                        }`}>
                          {lesson.title}
                        </span>
                        {lesson.completed ? (
                          <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-slate-950" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        ) : (
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              if (onComplete) onComplete(lesson.id);
                            }}
                            className="px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-[9px] font-black text-white uppercase tracking-widest hover:bg-white/20 transition-all cursor-pointer"
                            style={{ pointerEvents: 'auto' }}
                          >
                            Başla
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {selectedModule !== module.id && (
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelectedModule(module.id);
                    }}
                    className="w-full py-3 bg-white/10 border border-white/10 rounded-xl text-[10px] font-black text-white uppercase tracking-widest hover:bg-white/20 transition-all cursor-pointer"
                    style={{ pointerEvents: 'auto' }}
                  >
                    Modülü Aç →
                  </button>
                )}
              </div>

              <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LearningHub;


