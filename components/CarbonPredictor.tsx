
import React, { useState } from 'react';

interface CarbonPredictorProps {
  onClose: () => void;
}

const CarbonPredictor: React.FC<CarbonPredictorProps> = ({ onClose }) => {
  const [prediction, setPrediction] = useState<{
    futureMonth: number;
    predictedReduction: number;
    confidence: number;
    recommendations: string[];
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(6);

  const handlePredict = async () => {
    setLoading(true);
    // Simulated AI prediction
    setTimeout(() => {
      const predictedReduction = Math.floor(Math.random() * 500) + 200;
      const confidence = Math.floor(Math.random() * 20) + 75;
      setPrediction({
        futureMonth: selectedMonth,
        predictedReduction,
        confidence,
        recommendations: [
          'Elektrikli araç kullanımına geçiş yaparsanız %35 daha fazla azaltım sağlayabilirsiniz.',
          'Haftada 2 gün etsiz beslenme ile %18 ek azaltım mümkün.',
          'Yenilenebilir enerji kaynağına geçiş %42 azaltım sağlar.'
        ]
      });
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-2xl animate-in fade-in duration-300" 
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onClose();
        }}
      ></div>
      <div 
        className="relative w-full max-w-[500px] glass-card rounded-[3rem] border-white/10 p-10 animate-in zoom-in-95 duration-500 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-2">AI Karbon Tahmincisi</h3>
            <p className="text-[10px] text-white/40 uppercase font-black tracking-widest">Gemini AI ile Gelecek Analizi</p>
          </div>
          <button 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onClose();
            }}
            className="text-white/20 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {!prediction ? (
          <div className="space-y-8">
            <div>
              <label className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] mb-4 block">
                Kaç Ay Sonrasını Tahmin Etmek İstersiniz?
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="1"
                  max="12"
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                  className="flex-1 accent-emerald-500"
                />
                <div className="text-3xl font-black gradient-text min-w-[60px] text-center">
                  {selectedMonth}
                </div>
                <span className="text-xs font-black text-white/40 uppercase">AY</span>
              </div>
            </div>

            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handlePredict();
              }}
              disabled={loading}
              className="w-full py-5 bg-gradient-to-r from-emerald-500 to-emerald-400 text-slate-950 rounded-2xl font-black text-xs uppercase tracking-widest hover:from-emerald-400 hover:to-emerald-300 transition-all shadow-xl shadow-emerald-500/30 disabled:opacity-50 cursor-pointer relative z-10"
              style={{ pointerEvents: 'auto' }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-3">
                  <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                  AI Analiz Ediyor...
                </span>
              ) : (
                'Tahmin Oluştur →'
              )}
            </button>
          </div>
        ) : (
          <div className="space-y-6 animate-in slide-in-from-bottom-5 duration-500">
            <div className="glass-card p-6 rounded-2xl border-emerald-500/30 bg-emerald-500/10">
              <div className="text-center">
                <div className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-2">
                  {selectedMonth} AY SONRA TAHMİNİ AZALTIM
                </div>
                <div className="text-6xl font-black gradient-text mb-2">
                  {prediction.predictedReduction}kg
                </div>
                <div className="text-xs text-white/50 font-bold">
                  Güvenilirlik: %{prediction.confidence}
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-black text-white uppercase tracking-widest mb-4">
                AI Önerileri
              </h4>
              <div className="space-y-3">
                {prediction.recommendations.map((rec, i) => (
                  <div 
                    key={i}
                    className="p-4 bg-white/5 rounded-xl border border-white/5 flex items-start gap-3"
                  >
                    <div className="w-6 h-6 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-[10px] font-black text-emerald-400 flex-shrink-0">
                      {i + 1}
                    </div>
                    <p className="text-xs text-white/70 font-medium leading-relaxed">{rec}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setPrediction(null);
                }}
                className="flex-1 py-4 bg-white/5 border border-white/10 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-white/10 transition-all cursor-pointer"
                style={{ pointerEvents: 'auto' }}
              >
                Yeni Tahmin
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onClose();
                }}
                className="flex-1 py-4 bg-emerald-500 text-slate-950 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-emerald-400 transition-all cursor-pointer"
                style={{ pointerEvents: 'auto' }}
              >
                Kapat
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CarbonPredictor;


