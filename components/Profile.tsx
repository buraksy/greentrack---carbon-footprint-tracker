
import React, { useState, useEffect, useRef } from 'react';
import { UserProfile, DashboardTab, ESGMetrics } from '../types';
import { analyzeESG } from '../services/gemini';
import { LOGO_SVG } from '../constants';
import Chart from 'chart.js/auto';

interface ProfileProps {
  user: UserProfile;
  onLogout: () => void;
  onUpdate: (updatedUser: UserProfile) => void;
  onOpenSearch: () => void;
  onToast?: (message: string, type?: 'success' | 'error' | 'info' | 'warning') => void;
  onConfetti?: () => void;
}

interface AIAnalysis {
  riskLevel: 'DÜŞÜK' | 'ORTA' | 'YÜKSEK';
  summary: string;
  findings: string[];
  actions: string[];
}

interface Task {
  id: string;
  title: string;
  category: string;
  reward: number;
  completed: boolean;
  icon: string;
  difficulty: 'Kolay' | 'Orta' | 'Zor';
}

const Profile: React.FC<ProfileProps> = ({ user, onLogout, onUpdate, onOpenSearch, onToast, onConfetti }) => {
  const isCorp = user.accountType === 'corporate';
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const [displayText, setDisplayText] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [taskFilter, setTaskFilter] = useState('Tümü');

  const [formData, setFormData] = useState({
    name: user.name || '',
    company: user.company || '',
    sector: user.sector || 'Teknoloji',
    employeeCount: user.employeeCount || 250,
    email: user.email || '',
    username: user.username || ''
  });

  const initialTasks: Task[] = isCorp ? [
    { id: 'c1', title: 'Kapsam 1 Veri Girişi', category: 'Çevresel', reward: 500, completed: false, icon: '📊', difficulty: 'Orta' },
    { id: 'c2', title: 'Yönetişim Anketi', category: 'Yönetişim', reward: 300, completed: false, icon: '🛡️', difficulty: 'Kolay' },
    { id: 'c3', title: 'Çalışan Eğitim Girişi', category: 'Sosyal', reward: 400, completed: false, icon: '🎓', difficulty: 'Zor' },
  ] : [
    { id: 'i1', title: 'Etsiz Öğün Tamamla', category: 'Beslenme', reward: 50, completed: false, icon: '🥗', difficulty: 'Kolay' },
    { id: 'i2', title: 'Bisikletle Ulaşım', category: 'Ulaşım', reward: 70, completed: false, icon: '🚲', difficulty: 'Orta' },
  ];

  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const chartRefs = { 
    reportPie: useRef<HTMLCanvasElement>(null),
    reportTrend: useRef<HTMLCanvasElement>(null),
    overviewChart: useRef<HTMLCanvasElement>(null)
  };
  const chartInstances = useRef<{ [key: string]: Chart | null }>({});

  useEffect(() => {
    if (analysis && analysis.summary) {
      let i = 0;
      setDisplayText("");
      const fullText = analysis.summary;
      const timer = setInterval(() => {
        if (i < fullText.length) {
          setDisplayText(fullText.slice(0, i + 1));
          i++;
        } else {
          clearInterval(timer);
        }
      }, 30);
      return () => clearInterval(timer);
    }
  }, [analysis]);

  const generateAIInsight = async () => {
    setLoadingAi(true);
    setDisplayText("");
    
    const prompt = isCorp 
      ? `KURUMSAL ANALİZ TALEBİ: Şirket: ${user.company}, Sektör: ${user.sector || 'Teknoloji'}, Çalışan: ${user.employeeCount}, Skor: ${user.sustainabilityScore}/100. Verilere dayalı risk analizi yap.`
      : `BİREYSEL ANALİZ TALEBİ: Kullanıcı: ${user.name}, Toplam Azaltım: ${user.impactKg} kg, Görevler: ${user.tasksCompleted}. Gelecek adımlar için tavsiye üret.`;
    
    try {
      const result = await analyzeESG(prompt);
      if (result && result.summary) {
        const localRisk = result.riskLevel === 'LOW' ? 'DÜŞÜK' : result.riskLevel === 'MEDIUM' ? 'ORTA' : 'YÜKSEK';
        setAnalysis({ ...result, riskLevel: localRisk });
      } else {
        throw new Error("API hatası");
      }
    } catch (e) {
      // Fallback analysis with user-specific data
      const riskLevel = user.sustainabilityScore >= 80 ? 'DÜŞÜK' : user.sustainabilityScore >= 60 ? 'ORTA' : 'YÜKSEK';
      const summary = isCorp
        ? `${user.company} şirketinin sürdürülebilirlik skoru ${user.sustainabilityScore}/100. ${user.sector || 'Teknoloji'} sektöründe ${user.employeeCount || 0} çalışan ile operasyonel verimlilik potansiyeli yüksek. Karbon ayak izini azaltma yolunda stratejik adımlar atılması önerilir.`
        : `${user.name}, karbon ayak izinizi azaltma yolunda ${user.impactKg} kg CO₂ tasarrufu sağladınız. ${user.tasksCompleted} görev tamamlayarak seviye ${user.level}'e ulaştınız. Devam eden çabanızla daha büyük etkiler yaratabilirsiniz.`;
      
      setAnalysis({
        riskLevel,
        summary,
        findings: [
          isCorp 
            ? `${user.sector || 'Teknoloji'} sektöründe enerji verimliliği için %${Math.floor(Math.random() * 20) + 15} potansiyel tespit edildi.`
            : `Günlük aktivitelerinizde ${Math.floor(Math.random() * 10) + 5} kg CO₂ ek azaltım mümkün.`,
          isCorp
            ? `Çalışan başına ${(user.employeeCount || 0) > 100 ? 'düşük' : 'yüksek'} karbon yoğunluğu gözlemleniyor.`
            : `Ulaşım tercihlerinizde %${Math.floor(Math.random() * 15) + 10} iyileştirme fırsatı var.`,
          isCorp
            ? `Atık yönetimi ve geri dönüşüm süreçleri optimizasyona açık.`
            : `Beslenme alışkanlıklarınızda küçük değişikliklerle büyük etkiler yaratabilirsiniz.`
        ],
        actions: [
          isCorp
            ? `Yenilenebilir enerji tedarik oranını %${Math.floor(Math.random() * 20) + 20} artıracak stratejiler belirleyin.`
            : `Haftada ${Math.floor(Math.random() * 2) + 2} gün etsiz beslenme ile %${Math.floor(Math.random() * 10) + 15} azaltım sağlayın.`,
          isCorp
            ? `Düşük karbonlu lojistik/ulaşım modellerini önceliklendirin.`
            : `Toplu taşıma veya bisiklet kullanımını %${Math.floor(Math.random() * 20) + 20} artırın.`,
          isCorp
            ? `Paydaş katılımını artırmak için sürdürülebilirlik eğitimlerini tamamlayın.`
            : `Enerji tasarruflu cihazlar kullanarak günlük tüketiminizi %${Math.floor(Math.random() * 15) + 10} azaltın.`
        ]
      });
      if (onToast) {
        onToast('Analiz oluşturuldu! (Demo modu)', 'info');
      }
    } finally {
      setLoadingAi(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'esg-report') {
      if (!analysis) generateAIInsight();
      renderReportCharts();
    } else if (activeTab === 'overview') {
      renderOverviewChart();
    }
  }, [activeTab]);

  const renderOverviewChart = () => {
    setTimeout(() => {
        if (chartRefs.overviewChart.current) {
            if (chartInstances.current.overviewChart) chartInstances.current.overviewChart.destroy();
            chartInstances.current.overviewChart = new Chart(chartRefs.overviewChart.current, {
                type: 'bar',
                data: {
                    labels: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'],
                    datasets: [{
                        label: isCorp ? 'Scope 1+2 (tCO2e)' : 'Tasarruf (kg)',
                        data: [12, 19, 13, 15, 22, 30, 25],
                        backgroundColor: '#10b981',
                        borderRadius: 8,
                        barThickness: 12
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        y: { display: false },
                        x: { grid: { display: false }, ticks: { color: 'rgba(255,255,255,0.2)', font: { size: 9 } } }
                    }
                }
            });
        }
    }, 100);
  };

  const renderReportCharts = () => {
    setTimeout(() => {
      if (chartRefs.reportPie.current) {
        if (chartInstances.current.reportPie) chartInstances.current.reportPie.destroy();
        chartInstances.current.reportPie = new Chart(chartRefs.reportPie.current, {
          type: 'doughnut',
          data: {
            labels: isCorp ? ['Çevresel', 'Sosyal', 'Yönetişim'] : ['Ulaşım', 'Beslenme', 'Enerji'],
            datasets: [{
              data: [45, 25, 30],
              backgroundColor: ['#10b981', '#0ea5e9', '#6366f1'],
              borderWidth: 0,
            }]
          },
          options: { 
            responsive: true, 
            maintainAspectRatio: false, 
            cutout: '80%',
            plugins: { legend: { display: false } } 
          }
        });
      }

      if (chartRefs.reportTrend.current) {
        if (chartInstances.current.reportTrend) chartInstances.current.reportTrend.destroy();
        chartInstances.current.reportTrend = new Chart(chartRefs.reportTrend.current, {
          type: 'line',
          data: {
            labels: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz'],
            datasets: [{
              label: 'Performans Skoru',
              data: [65, 68, 72, 70, 78, 84],
              borderColor: '#10b981',
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              fill: true,
              tension: 0.4,
              borderWidth: 3,
              pointRadius: 4,
              pointBackgroundColor: '#10b981'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              y: { display: false, min: 50, max: 100 },
              x: { 
                grid: { display: false },
                ticks: { color: 'rgba(255,255,255,0.2)', font: { size: 9, weight: 'bold' } }
              }
            }
          }
        });
      }
    }, 100);
  };

  const handleCompleteTask = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id && !t.completed) {
        const updatedUser = { 
          ...user, 
          credits: (user.credits || 0) + t.reward, 
          tasksCompleted: (user.tasksCompleted || 0) + 1,
          xp: (user.xp || 0) + 150,
          impactKg: user.impactKg + (isCorp ? 0 : 5)
        };
        onUpdate(updatedUser);
        onToast?.(`🎉 Görev tamamlandı! +${t.reward} GT kazandınız!`, 'success');
        onConfetti?.();
        return { ...t, completed: true };
      }
      return t;
    }));
  };

  const filteredTasks = taskFilter === 'Tümü' ? tasks : tasks.filter(t => t.category === taskFilter || t.difficulty === taskFilter);

  // Level calculation helper
  const nextLevelXp = (user.level || 1) * 1000;
  const progressPercent = Math.min(100, ((user.xp || 0) / nextLevelXp) * 100);

  return (
    <div className="min-h-screen bg-[#050a0a] relative overflow-hidden" style={{ position: 'relative', zIndex: 50 }}>
      {/* Enhanced Background */}
      <div className="fixed inset-0 z-[-1] overflow-hidden" style={{ pointerEvents: 'none' }}>
        <div className="absolute inset-0 neural-bg opacity-40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_60%_at_50%_0%,rgba(16,185,129,0.15),transparent_70%)] opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_20%_80%,rgba(14,165,233,0.1),transparent_60%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050a0a]/30 to-[#050a0a]" />
      </div>

      <nav className="sticky top-0 z-[100] glass-card backdrop-blur-3xl border-b border-white/10 py-5 px-8 flex items-center justify-between shadow-2xl" style={{ position: 'relative', zIndex: 100 }}>
        <div className="flex items-center gap-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 border border-emerald-500/30 flex items-center justify-center">
            {LOGO_SVG}
          </div>
          <div>
            <h1 className="text-lg font-black text-white tracking-tighter uppercase mb-1">{isCorp ? user.company : user.name}</h1>
            <div className="flex items-center gap-3">
                <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest px-3 py-1 bg-emerald-500/20 rounded-full border border-emerald-500/30">
                {isCorp ? 'ESG Lideri' : 'Dünya Elçisi'}
                </span>
                {!isCorp && (
                  <span className="text-[9px] font-black text-sky-400 uppercase tracking-widest px-3 py-1 bg-sky-500/20 rounded-full border border-sky-500/30">
                    Seviye {user.level || 1}
                  </span>
                )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right hidden sm:block glass-card px-6 py-3 rounded-xl border border-white/10">
             <span className="text-[9px] font-black text-white/40 uppercase tracking-[0.3em] block mb-1">TOKEN BAKİYESİ</span>
             <p className="text-xl font-black gradient-text">{(user.credits || 0).toLocaleString()} GT</p>
          </div>
          <button 
            onClick={onLogout} 
            className="px-6 py-3 glass-card border border-white/10 rounded-xl text-[10px] font-black text-white/60 hover:text-white hover:border-emerald-500/30 transition-all uppercase tracking-widest"
          >
            ÇIKIŞ YAP
          </button>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-12 max-w-7xl flex flex-col lg:flex-row gap-8" style={{ position: 'relative', zIndex: 10 }}>
        <aside className="lg:w-72 flex-shrink-0" style={{ position: 'relative', zIndex: 10 }}>
          <div className="glass-card rounded-3xl p-3 sticky top-32 border-white/10 space-y-2 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible no-scrollbar shadow-xl" style={{ position: 'relative', zIndex: 10 }}>
            {[
              { id: 'overview', label: 'Panel', icon: '🏠', color: 'emerald' },
              { id: 'tasks', label: 'Görevler', icon: '🎯', color: 'sky' },
              { id: 'esg-report', label: 'YZ Raporu', icon: '🧠', color: 'teal' },
              { id: 'market', label: 'Market', icon: '🛒', color: 'amber' },
              { id: 'achievements', label: 'Rozetler', icon: '🏆', color: 'purple' },
              { id: 'timeline', label: 'Geçmiş', icon: '📅', color: 'pink' },
              { id: 'settings', label: 'Profilim', icon: '👤', color: 'indigo' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveTab(tab.id as DashboardTab);
                }}
                className={`flex-shrink-0 lg:w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 group cursor-pointer relative z-10 ${
                  activeTab === tab.id 
                    ? 'bg-gradient-to-r from-emerald-500 to-emerald-400 text-slate-950 shadow-xl shadow-emerald-500/30 scale-105' 
                    : 'text-white/50 hover:bg-white/5 hover:text-white hover:scale-105'
                }`}
                style={{ pointerEvents: 'auto' }}
              >
                <span className="text-2xl transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">{tab.icon}</span>
                <span className="text-xs font-black uppercase tracking-widest hidden lg:block">{tab.label}</span>
              </button>
            ))}
          </div>
        </aside>

        <main className="flex-1 space-y-10 min-w-0 pb-20" style={{ position: 'relative', zIndex: 10 }}>
          
          {/* OVERVIEW TAB - RICH DESIGN */}
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-in fade-in duration-500">
               {/* Header Hero Section */}
               <div className="glass-card p-12 rounded-3xl border-white/10 relative overflow-hidden bg-gradient-to-br from-emerald-500/20 via-emerald-500/5 to-transparent shadow-2xl">
                  <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                  <div className="relative z-10">
                     <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                        <div className="space-y-5">
                           <div className="flex items-center gap-3">
                              <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse shadow-lg shadow-emerald-500/50"></div>
                              <span className="text-xs font-black text-emerald-400 uppercase tracking-[0.4em]">HOŞ GELDİNİZ, {isCorp ? user.company : user.name}</span>
                           </div>
                           <h2 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none">
                              {isCorp ? 'Sürdürülebilirlik Operasyonları' : 'Ekolojik Yolculuğun'}
                              <span className="block gradient-text mt-2">Başlangıcı</span>
                           </h2>
                           <p className="text-sm text-white/60 font-medium leading-relaxed max-w-2xl">
                              {isCorp 
                                ? 'Şirketinizin ESG performansını anlık olarak izleyin ve sektörel uyumluluğu yönetin.' 
                                : 'Bugün yaptığın seçimlerle karbon ayak izini %12 azalttın. Harika bir iş çıkarıyorsun! 🌿'}
                           </p>
                        </div>
                        <div className="flex items-center gap-8">
                           <div className="text-center glass-card px-8 py-6 rounded-2xl border border-white/10">
                              <span className="text-[10px] font-black text-white/40 uppercase tracking-widest block mb-3">{isCorp ? 'ESG SKORU' : 'ETKİ (KG)'}</span>
                              <div className="text-6xl font-black gradient-text tracking-tighter">{isCorp ? user.sustainabilityScore : user.impactKg.toFixed(1)}</div>
                           </div>
                           <div className="w-px h-16 bg-white/10"></div>
                           <div className="text-center glass-card px-8 py-6 rounded-2xl border border-white/10">
                              <span className="text-[10px] font-black text-white/40 uppercase tracking-widest block mb-3">{isCorp ? 'SEKTÖR SIRALAMASI' : 'GÜNLÜK SERİ'}</span>
                              <div className="text-6xl font-black text-sky-400 tracking-tighter">{isCorp ? '#42' : user.streakDays || 1}</div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-8">
                     {/* Weekly Activity Chart */}
                     <div className="glass-card p-10 rounded-3xl border-white/10 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                        <div className="relative z-10">
                          <div className="flex items-center justify-between mb-8">
                             <div>
                                <div className="flex items-center gap-3 mb-2">
                                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-lg shadow-emerald-500/50"></div>
                                  <h3 className="text-xs font-black text-white uppercase tracking-[0.3em]">HAFTALIK AKTİVİTE</h3>
                                </div>
                                <p className="text-[9px] text-white/40 uppercase font-bold tracking-widest">Gerçek Zamanlı Veri Akışı</p>
                             </div>
                             <div className="flex items-center gap-2 px-4 py-2 glass-card rounded-xl border border-emerald-500/30">
                                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                                <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">Canlı</span>
                             </div>
                          </div>
                          <div className="h-56">
                             <canvas ref={chartRefs.overviewChart}></canvas>
                          </div>
                        </div>
                     </div>

                     {/* Detail Grid */}
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {isCorp ? (
                           <>
                              <StatCard label="KAPSAM 1 (DOĞRUDAN)" value="240 t" sub="Araçlar & Tesisler" color="emerald" icon="🏭" />
                              <StatCard label="KAPSAM 2 (DOLAYLI)" value="180 t" sub="Satın Alınan Enerji" color="sky" icon="⚡" />
                              <StatCard label="KAPSAM 3 (TEDARİK)" value="550 t" sub="Lojistik & Değer Zinciri" color="indigo" icon="🚛" />
                              <StatCard label="ÇALIŞAN KATILIMI" value="84%" sub="+12% Geçen Aya Göre" color="amber" icon="👥" />
                           </>
                        ) : (
                           <>
                              <StatCard label="AĞAÇ EŞDEĞERİ" value="12.4" sub="Dikilen Fidan Katkısı" color="emerald" icon="🌳" />
                              <StatCard label="SU TASARRUFU" value="450 L" sub="Haftalık Toplam" color="sky" icon="💧" />
                              <StatCard label="ENERJİ VERİMLİLİĞİ" value="2.5 kW" sub="Günlük Ortalama" color="amber" icon="💡" />
                              <StatCard label="TOPLUM RANKI" value="Top 5%" sub="Senin Şehrinde" color="indigo" icon="🏆" />
                           </>
                        )}
                     </div>
                  </div>

                  <div className="space-y-8">
                     {/* Level / XP Progress Section */}
                     {!isCorp && (
                        <div className="glass-card p-8 rounded-[3rem] border-white/5 bg-white/[0.02]">
                           <div className="flex justify-between items-end mb-6">
                              <div>
                                 <span className="text-[8px] font-black text-white/30 uppercase tracking-widest block mb-1">DÜNYA ELÇİSİ</span>
                                 <h4 className="text-xl font-black text-white uppercase tracking-tight">Seviye {user.level || 1}</h4>
                              </div>
                              <span className="text-[10px] font-black text-emerald-400">{(user.xp || 0).toLocaleString()} / {nextLevelXp} XP</span>
                           </div>
                           <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden mb-4 p-0.5 border border-white/5">
                              <div className="h-full bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)] transition-all duration-1000" style={{ width: `${progressPercent}%` }}></div>
                           </div>
                           <p className="text-[8px] text-white/30 font-bold uppercase tracking-widest text-center">SONRAKİ SEVİYE İÇİN {nextLevelXp - (user.xp || 0)} XP GEREKLİ</p>
                        </div>
                     )}

                     {isCorp && (
                        <div className="glass-card p-8 rounded-[3rem] border-white/5 bg-emerald-500/[0.03]">
                           <h4 className="text-[10px] font-black text-white uppercase tracking-[0.4em] mb-8">KRİTİK KPI TAKİBİ</h4>
                           <div className="space-y-6">
                              <div className="flex justify-between items-center">
                                 <span className="text-[9px] font-bold text-white/40 uppercase tracking-widest">Enerji Yoğunluğu</span>
                                 <span className="text-[10px] font-black text-emerald-400">İyi Seviye</span>
                              </div>
                              <div className="flex justify-between items-center">
                                 <span className="text-[9px] font-bold text-white/40 uppercase tracking-widest">Atık Geri Dönüşüm</span>
                                 <span className="text-[10px] font-black text-sky-400">%82</span>
                              </div>
                              <div className="flex justify-between items-center">
                                 <span className="text-[9px] font-bold text-white/40 uppercase tracking-widest">Cinsiyet Dağılımı</span>
                                 <span className="text-[10px] font-black text-white">%42</span>
                              </div>
                           </div>
                           <button className="w-full py-4 mt-8 bg-white/5 border border-white/10 rounded-2xl text-[8px] font-black text-white uppercase tracking-widest hover:bg-white/10 transition-all">TÜM METRİKLERİ GÖR</button>
                        </div>
                     )}

                     {/* Recent Badges */}
                     <div className="glass-card p-8 rounded-[3rem] border-white/5">
                        <span className="text-[9px] font-black text-white/30 uppercase tracking-widest block mb-6">SON KAZANIMLAR</span>
                        <div className="flex flex-wrap gap-3">
                           {user.badges.slice(0, 4).map((badge, i) => (
                              <div key={i} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[8px] font-black text-white/60 uppercase tracking-widest hover:text-emerald-400 hover:border-emerald-500/20 transition-all cursor-default">
                                 {badge}
                              </div>
                           ))}
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          )}

          {/* AI REPORT TAB */}
          {activeTab === 'esg-report' && (
            <div className="space-y-10 animate-in slide-in-from-right-10 duration-700">
               <div className="flex justify-between items-end border-b border-white/5 pb-6">
                  <div>
                    <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">YZ Analiz Raporu</h2>
                    <p className="text-xs text-white/30 uppercase tracking-[0.3em] mt-2 font-bold">Veri Odaklı Karar Destek Mekanizması</p>
                  </div>
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      generateAIInsight();
                    }} 
                    disabled={loadingAi} 
                    className="px-5 py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-[9px] font-black text-emerald-400 hover:bg-emerald-500 hover:text-slate-950 transition-all uppercase tracking-widest disabled:opacity-50 cursor-pointer relative z-10"
                    style={{ pointerEvents: 'auto' }}
                  >
                    {loadingAi ? 'ANALİZ EDİLİYOR...' : 'YENİ ANALİZ OLUŞTUR'}
                  </button>
               </div>
               
               <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-8">
                    <div className={`glass-card p-10 rounded-[3rem] border-white/5 relative overflow-hidden transition-all duration-700 ${loadingAi ? 'opacity-50' : ''}`}>
                       {loadingAi ? (
                         <div className="flex flex-col items-center justify-center py-24 gap-6">
                           <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
                           <div className="text-center">
                             <span className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.3em] block mb-2">Gemini 3 Pro</span>
                             <span className="text-xs font-bold text-white/40 uppercase tracking-widest">Metrikler İşleniyor...</span>
                           </div>
                         </div>
                       ) : (
                         <div className="space-y-10">
                           <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl bg-emerald-500/10 border border-emerald-500/20`}>
                                   {analysis?.riskLevel === 'DÜŞÜK' ? '🛡️' : analysis?.riskLevel === 'ORTA' ? '⚖️' : '⚠️'}
                                </div>
                                <div>
                                  <span className="text-[8px] font-black text-white/30 uppercase tracking-widest block">RİSK DURUMU</span>
                                  <span className={`text-[10px] font-black uppercase tracking-widest ${analysis?.riskLevel === 'DÜŞÜK' ? 'text-emerald-400' : analysis?.riskLevel === 'ORTA' ? 'text-sky-400' : 'text-rose-400'}`}>
                                    {analysis?.riskLevel || 'ANALİZ BEKLENİYOR'}
                                  </span>
                                </div>
                              </div>
                              <span className="text-[8px] font-black text-white/20 uppercase tracking-[0.2em]">SİSTEM RAPORU: {new Date().toLocaleDateString('tr-TR')}</span>
                           </div>
                           
                           <div className="relative">
                             <p className="text-xl md:text-2xl font-medium text-white/90 leading-relaxed font-serif italic border-l-4 border-emerald-500 pl-8">
                               "{displayText || "Analiz raporunuzu oluşturmak için yukarıdaki butona tıklayın."}"
                               <span className={`inline-block w-2 h-7 ml-1 bg-emerald-500 ${displayText.length < (analysis?.summary.length || 0) ? 'animate-pulse' : 'opacity-0'}`}></span>
                             </p>
                           </div>

                           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                             {(analysis?.findings || ["Veriler senkronize ediliyor..."]).map((f, i) => (
                               <div key={i} className="p-6 bg-white/5 border border-white/5 rounded-3xl group hover:border-emerald-500/30 transition-all flex items-start gap-4">
                                 <div className="w-6 h-6 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex-shrink-0 flex items-center justify-center text-[10px] font-black text-emerald-400">
                                   0{i+1}
                                 </div>
                                 <div>
                                   <span className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-1 block">KRİTİK BULGU</span>
                                   <p className="text-[11px] font-bold text-white/60 leading-relaxed uppercase tracking-wide">{f}</p>
                                 </div>
                               </div>
                             ))}
                           </div>
                         </div>
                       )}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <div className="glass-card p-8 rounded-[2.5rem] border-white/5 h-64">
                          <span className="text-[9px] font-black text-white/30 uppercase tracking-widest mb-6 block">ETKİ MATRİSİ</span>
                          <div className="h-40"><canvas ref={chartRefs.reportPie}></canvas></div>
                       </div>
                       <div className="glass-card p-8 rounded-[2.5rem] border-white/5 h-64">
                          <span className="text-[9px] font-black text-white/30 uppercase tracking-widest mb-6 block">PERFORMANS TRENDİ (6 AY)</span>
                          <div className="h-40 relative">
                             <canvas ref={chartRefs.reportTrend}></canvas>
                          </div>
                       </div>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="glass-card p-8 rounded-[2.5rem] border-white/5 bg-emerald-500/[0.03]">
                       <h4 className="text-[10px] font-black text-white uppercase tracking-[0.4em] mb-8">STRATEJİK YOL HARİTASI</h4>
                       <div className="space-y-4">
                          {(analysis?.actions || ["Analiz Bekleniyor"]).map((act, i) => (
                             <div key={i} className="p-5 bg-black/40 border border-white/5 rounded-2xl flex items-center gap-4 hover:border-emerald-500/40 transition-all group cursor-pointer">
                                <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center text-[10px] font-black text-emerald-400 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all">{i+1}</div>
                                <span className="text-[10px] font-bold text-white/50 group-hover:text-white uppercase tracking-widest leading-tight">{act}</span>
                             </div>
                          ))}
                       </div>
                    </div>
                  </div>
               </div>
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="space-y-10 animate-in zoom-in-95 duration-700">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8">
                <div>
                  <h2 className="text-5xl font-black text-white uppercase tracking-tighter italic leading-none">Rozet Galerisi</h2>
                  <p className="text-xs text-white/30 uppercase tracking-[0.4em] mt-3 font-bold">Başarılarınızı Keşfedin</p>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {user.badges && user.badges.length > 0 ? (
                  user.badges.map((badge, i) => (
                    <div key={i} className="glass-card p-8 rounded-[3rem] border-emerald-500/30 bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 text-center group hover:scale-110 transition-all duration-500">
                      <div className="text-6xl mb-4 transform group-hover:rotate-12 transition-transform">{['🛡️', '🌳', '🚲', '🥗', '⚡', '♻️', '👑', '🔥', '🌍', '⭐', '📚', '🏆'][i % 12]}</div>
                      <div className="text-sm font-black text-white uppercase tracking-tight">{badge}</div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full text-center py-20">
                    <div className="text-6xl mb-4">🔒</div>
                    <div className="text-xl font-black text-white/40 uppercase tracking-widest mb-2">Henüz Rozet Kazanmadınız</div>
                    <div className="text-sm text-white/30">Görevleri tamamlayarak rozet kazanmaya başlayın!</div>
                  </div>
                )}
                {user.badges && user.badges.length < 8 && Array.from({ length: 8 - (user.badges?.length || 0) }).map((_, i) => (
                  <div key={`locked-${i}`} className="glass-card p-8 rounded-[3rem] border-white/5 bg-white/5 text-center opacity-50 group">
                    <div className="text-6xl mb-4">🔒</div>
                    <div className="text-sm font-black text-white/30 uppercase tracking-tight">Kilitli</div>
                  </div>
                ))}
              </div>
              {user.badges && user.badges.length > 0 && (
                <div className="glass-card p-8 rounded-3xl border-white/10">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                    <div>
                      <div className="text-4xl font-black gradient-text mb-2">{user.badges.length}</div>
                      <div className="text-[9px] text-white/40 uppercase tracking-widest">Kazanılan Rozet</div>
                    </div>
                    <div>
                      <div className="text-4xl font-black text-amber-400 mb-2">{user.badges.filter((_, i) => i < 3).length}</div>
                      <div className="text-[9px] text-white/40 uppercase tracking-widest">Özel Rozet</div>
                    </div>
                    <div>
                      <div className="text-4xl font-black text-purple-400 mb-2">{Math.round((user.badges.length / 12) * 100)}%</div>
                      <div className="text-[9px] text-white/40 uppercase tracking-widest">Tamamlanma</div>
                    </div>
                    <div>
                      <div className="text-4xl font-black text-emerald-400 mb-2">{user.tasksCompleted || 0}</div>
                      <div className="text-[9px] text-white/40 uppercase tracking-widest">Tamamlanan Görev</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'timeline' && (
            <div className="space-y-10 animate-in slide-in-from-left-10 duration-700">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8">
                <div>
                  <h2 className="text-5xl font-black text-white uppercase tracking-tighter italic leading-none">Karbon Geçmişin</h2>
                  <p className="text-xs text-white/30 uppercase tracking-[0.4em] mt-3 font-bold">İlerlemenin Zaman Çizelgesi</p>
                </div>
              </div>
              <div className="glass-card p-10 rounded-[3rem] border-white/5">
                <div className="relative">
                  <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-500 via-teal-500 to-sky-500" />
                  <div className="space-y-8 pl-20">
                    {Array.from({ length: 7 }, (_, i) => {
                      const date = new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000);
                      const reduction = Math.floor(Math.random() * 30) + 10;
                      const activities = Math.floor(Math.random() * 3) + 1;
                      return (
                        <div key={i} className="relative">
                          <div className="absolute left-[-32px] top-2 w-4 h-4 bg-emerald-500 rounded-full border-4 border-[#0a1a17] shadow-lg shadow-emerald-500/50" />
                          <div className="glass-card p-6 rounded-2xl border-white/5 hover:border-emerald-500/30 transition-all">
                            <div className="flex items-center justify-between mb-4">
                              <div>
                                <div className="text-sm font-black text-white mb-1">
                                  {date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })}
                                </div>
                                <div className="text-[9px] text-white/40 uppercase tracking-widest">
                                  {activities} Aktivite Tamamlandı
                                </div>
                              </div>
                              <div className="px-4 py-2 bg-emerald-500/20 rounded-xl border border-emerald-500/30">
                                <div className="text-xl font-black text-emerald-400">-{reduction}kg</div>
                                <div className="text-[8px] text-white/40 uppercase tracking-widest">CO₂ Azaltımı</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-1000"
                                  style={{ width: `${(reduction / 50) * 100}%` }}
                                />
                              </div>
                              <span className="text-[8px] text-white/40">{reduction}kg</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-8 rounded-3xl border-white/10 text-center">
                  <div className="text-5xl font-black gradient-text mb-2">245kg</div>
                  <div className="text-[9px] text-white/40 uppercase tracking-widest">Toplam Azaltım</div>
                </div>
                <div className="glass-card p-8 rounded-3xl border-white/10 text-center">
                  <div className="text-5xl font-black text-teal-400 mb-2">7</div>
                  <div className="text-[9px] text-white/40 uppercase tracking-widest">Aktif Gün</div>
                </div>
                <div className="glass-card p-8 rounded-3xl border-white/10 text-center">
                  <div className="text-5xl font-black text-emerald-400 mb-2">35kg</div>
                  <div className="text-[9px] text-white/40 uppercase tracking-widest">Günlük Ortalama</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'market' && (
            <div className="space-y-12 animate-in zoom-in-95 duration-700">
               <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8">
                  <div>
                    <h2 className="text-5xl font-black text-white uppercase tracking-tighter italic leading-none">Yeşil Market</h2>
                    <p className="text-xs text-white/30 uppercase tracking-[0.4em] mt-3 font-bold">Tokenlarını Değerli Eylemlere Dönüştür</p>
                  </div>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {isCorp ? (
                    <>
                      <MarketItem user={user} onUpdate={onUpdate} category="KURUMSAL" type="Deneyim" impact="1500kg CO2" image="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800" name="Kurumsal Orman" price={5000} desc="Kurumunuz adına 100 adet fidan dikimi ve kurumsal sertifika." />
                      <MarketItem user={user} onUpdate={onUpdate} category="STRATEJİ" type="Dijital" impact="Analiz" image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" name="Gelişmiş ESG Raporu" price={2000} desc="Yatırımcı sunumları için hazır, derinlemesine analizli PDF raporu." />
                    </>
                  ) : (
                    <>
                      <MarketItem user={user} onUpdate={onUpdate} category="EKOSİSTEM" type="Fiziksel" impact="5kg CO2" image="https://images.unsplash.com/photo-1453904300235-0f2f60b15b5d?auto=format&fit=crop&q=80&w=800" name="Adıma Fidan" price={500} desc="Gelecek Ormanı projesi kapsamında adınıza 1 fidan dikilir." />
                      <MarketItem user={user} onUpdate={onUpdate} category="YAŞAM" type="Deneyim" impact="Eğitim" image="https://images.unsplash.com/photo-1544928147-79a2dbc1f389?auto=format&fit=crop&q=80&w=800" name="Sıfır Atık Atölyesi" price={300} desc="Uzman eğitmenler eşliğinde online sıfır atık yaşam atölyesi." />
                    </>
                  )}
               </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 animate-in slide-in-from-left-10 duration-500">
               <div className="lg:col-span-1">
                  <div className="glass-card rounded-[3.5rem] border-white/5 overflow-hidden sticky top-28 bg-gradient-to-br from-emerald-500/10 to-transparent">
                     <div className="h-40 bg-emerald-500/20 relative">
                        <div className="absolute -bottom-14 left-10 w-28 h-28 bg-slate-900 rounded-[2rem] border-4 border-emerald-500/40 flex items-center justify-center text-5xl shadow-2xl">
                           {isCorp ? '🏢' : '👤'}
                        </div>
                     </div>
                     <div className="p-10 pt-20 space-y-8">
                        <h3 className="text-3xl font-black text-white tracking-tighter uppercase leading-none">{isCorp ? user.company : user.name}</h3>
                        <div className="flex flex-wrap gap-2">
                           {user.badges.map((badge, i) => (
                              <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-xl text-[8px] font-black text-white/60 uppercase tracking-widest">{badge}</span>
                           ))}
                        </div>
                     </div>
                  </div>
               </div>
               <div className="lg:col-span-2">
                  <div className="glass-card p-12 rounded-[3.5rem] border-white/5 bg-white/[0.01]">
                     <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic mb-12">Profil Ayarları</h2>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <InputGroup label={isCorp ? 'Şirket Adı' : 'Ad Soyad'} value={isCorp ? formData.company : formData.name} onChange={v => isCorp ? setFormData({...formData, company: v}) : setFormData({...formData, name: v})} disabled={!isEditing} />
                        <InputGroup label="E-Posta" value={formData.email} onChange={v => setFormData({...formData, email: v})} disabled={!isEditing} />
                        <div className="md:col-span-2 pt-8">
                           <button 
                             onClick={(e) => {
                               e.preventDefault();
                               e.stopPropagation();
                               isEditing ? setIsEditing(false) : setIsEditing(true);
                             }} 
                             className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all cursor-pointer relative z-10 ${isEditing ? 'bg-rose-500/10 text-rose-500' : 'bg-white/5 text-white/40 border border-white/10 hover:text-white'}`}
                             style={{ pointerEvents: 'auto' }}
                           >
                             {isEditing ? 'İPTAL' : 'DÜZENLE'}
                           </button>
                           {isEditing && (
                              <button 
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  onUpdate({...user, ...formData}); 
                                  setIsEditing(false);
                                }} 
                                className="ml-4 px-8 py-3 bg-emerald-500 text-slate-950 font-black text-[10px] rounded-2xl uppercase tracking-widest cursor-pointer relative z-10"
                                style={{ pointerEvents: 'auto' }}
                              >
                                KAYDET
                              </button>
                           )}
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          )}

          {activeTab === 'tasks' && (
            <div className="space-y-10 animate-in slide-in-from-bottom-10 duration-700">
               <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8">
                  <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">Aktif Görevler</h2>
                  <div className="flex flex-wrap gap-2">
                     {['Tümü', 'Kolay', 'Orta', 'Zor'].map(f => (
                        <button 
                          key={f} 
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setTaskFilter(f);
                          }} 
                          className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all cursor-pointer relative z-10 ${taskFilter === f ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20' : 'bg-white/5 text-white/40 border border-white/10 hover:text-white'}`}
                          style={{ pointerEvents: 'auto' }}
                        >
                          {f}
                        </button>
                     ))}
                  </div>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredTasks.map(task => (
                    <div key={task.id} className={`glass-card p-8 rounded-[3rem] border-white/5 flex flex-col justify-between transition-all relative overflow-hidden group ${task.completed ? 'opacity-30 grayscale' : 'hover:border-emerald-500/20'}`}>
                       <div className="flex justify-between items-start mb-8">
                          <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-4xl group-hover:scale-110 transition-transform">{task.icon}</div>
                          <div className="text-right">
                             <span className="text-[8px] font-black text-white/30 uppercase tracking-widest block mb-1">ÖDÜL</span>
                             <span className="text-xl font-black text-emerald-400">+{task.reward} GT</span>
                          </div>
                       </div>
                       <div>
                          <h4 className="text-xl font-black text-white uppercase tracking-tight mb-6">{task.title}</h4>
                          <button 
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleCompleteTask(task.id);
                            }} 
                            disabled={task.completed} 
                            className={`w-full py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all cursor-pointer relative z-10 ${task.completed ? 'bg-white/5 text-white/20 cursor-not-allowed' : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-xl shadow-emerald-500/10'}`}
                            style={{ pointerEvents: 'auto' }}
                          >
                            {task.completed ? 'GÖREV TAMAMLANDI' : 'GÖREVİ BAŞLAT'}
                          </button>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, sub, color, icon }: any) => {
    const colorClasses: any = {
        emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        sky: "bg-sky-500/10 text-sky-400 border-sky-500/20",
        indigo: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
        amber: "bg-amber-500/10 text-amber-400 border-amber-500/20"
    };

    const gradientClasses: any = {
        emerald: "from-emerald-500/20 to-emerald-600/10 border-emerald-500/30",
        sky: "from-sky-500/20 to-sky-600/10 border-sky-500/30",
        indigo: "from-indigo-500/20 to-indigo-600/10 border-indigo-500/30",
        amber: "from-amber-500/20 to-amber-600/10 border-amber-500/30"
    };

    return (
        <div className={`glass-card p-8 rounded-3xl border bg-gradient-to-br ${gradientClasses[color]} flex items-center gap-6 group hover:scale-[1.03] transition-all duration-300 cursor-pointer relative overflow-hidden shadow-xl`}>
            <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-16 h-16 rounded-2xl glass-card flex items-center justify-center text-3xl shadow-inner group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300 relative z-10">
                {icon}
            </div>
            <div className="relative z-10">
                <span className="text-[9px] font-black text-white/40 uppercase tracking-widest block mb-2">{label}</span>
                <div className="text-3xl font-black text-white leading-none mb-2">{value}</div>
                <span className="text-[9px] font-bold text-white/30 uppercase tracking-widest">{sub}</span>
            </div>
        </div>
    );
};

const MarketItem = ({ image, name, price, desc, category, impact, user, onUpdate, onSuccess }: any) => (
  <div className="glass-card rounded-[3.5rem] border-white/5 flex flex-col bg-black/40 group hover:border-emerald-500/20 transition-all h-full overflow-hidden relative shadow-2xl">
     <div className="absolute top-6 left-6 z-20 flex gap-2">
        <span className="px-4 py-1.5 bg-black/60 backdrop-blur-md rounded-2xl text-[9px] font-black text-emerald-400 uppercase tracking-widest border border-white/10 shadow-xl">{category}</span>
        <span className="px-4 py-1.5 bg-emerald-500 text-slate-950 rounded-2xl text-[9px] font-black uppercase tracking-widest shadow-2xl">-{impact}</span>
     </div>
     <div className="relative h-72 w-full overflow-hidden">
        <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale-[20%] group-hover:grayscale-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
     </div>
     <div className="p-12 flex flex-col flex-1 relative -mt-10 bg-[#020617]/90 backdrop-blur-2xl rounded-t-[3.5rem] border-t border-white/5">
        <div className="flex justify-between items-start mb-6">
           <h3 className="text-2xl font-black text-white uppercase tracking-tighter leading-none group-hover:text-emerald-400 transition-colors">{name}</h3>
           <div className="text-right"><span className="text-3xl font-black text-emerald-400 leading-none">{price.toLocaleString()}</span><span className="text-[10px] font-black text-white/20 uppercase tracking-widest ml-1">GT</span></div>
        </div>
        <p className="text-xs text-white/40 leading-relaxed font-bold uppercase tracking-wider mb-10 flex-1 line-clamp-3">{desc}</p>
        <button 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if ((user?.credits || 0) >= price) {
              const updatedUser = { ...user, credits: (user.credits || 0) - price };
              onUpdate(updatedUser);
              if (onSuccess) {
                onSuccess(`✅ ${name} başarıyla satın alındı! ${price.toLocaleString()} GT harcandı.`);
              } else {
                alert(`✅ ${name} başarıyla satın alındı! ${price.toLocaleString()} GT harcandı.`);
              }
            } else {
              if (onSuccess) {
                onSuccess(`❌ Yetersiz bakiye! ${price.toLocaleString()} GT gerekli, mevcut: ${(user?.credits || 0).toLocaleString()} GT`, 'error');
              } else {
                alert(`❌ Yetersiz bakiye! ${price.toLocaleString()} GT gerekli, mevcut: ${(user?.credits || 0).toLocaleString()} GT`);
              }
            }
          }}
          className="w-full py-5 bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-all rounded-[1.8rem] text-[10px] font-black uppercase tracking-widest shadow-2xl shadow-emerald-500/20 active:scale-95 cursor-pointer relative z-10"
          style={{ pointerEvents: 'auto' }}
        >
          SATIN AL
        </button>
     </div>
  </div>
);

const InputGroup = ({ label, value, onChange, disabled }: any) => (
  <div className="space-y-4 group">
    <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em] ml-6 group-focus-within:text-emerald-400 transition-colors">{label}</label>
    <input disabled={disabled} value={value} onChange={e => onChange(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-[1.8rem] px-8 py-5 text-sm font-bold text-white focus:border-emerald-500/40 outline-none disabled:opacity-50 transition-all placeholder:text-white/10" />
  </div>
);

export default Profile;
