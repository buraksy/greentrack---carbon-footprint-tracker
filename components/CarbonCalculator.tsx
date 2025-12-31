
import React, { useState } from 'react';

interface CarbonCalculatorProps {
  onClose: () => void;
}

const CarbonCalculator: React.FC<CarbonCalculatorProps> = ({ onClose }) => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    transport: 20, // km per day
    diet: 'omnivore',
    energy: 'standard'
  });

  const calculateResult = () => {
    let transportEm = data.transport * 0.17 * 365; // average car emission per km
    let dietEm = data.diet === 'vegan' ? 1500 : data.diet === 'vegetarian' ? 2200 : 3300; // annual kg
    let energyEm = data.energy === 'renewable' ? 200 : 1200; // annual kg
    return (transportEm + dietEm + energyEm) / 1000; // tons
  };

  const isLastStep = step === 4;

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
        className="relative w-full max-w-[450px] glass-card rounded-[3rem] border-white/10 p-10 animate-in zoom-in-95 duration-500 shadow-2xl overflow-hidden"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        {/* Progress Dots */}
        {!isLastStep && (
          <div className="flex justify-center gap-2 mb-10">
            {[1, 2, 3].map(i => (
              <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${step === i ? 'w-8 bg-emerald-500 shadow-[0_0_10px_#10b981]' : 'w-2 bg-white/10'}`}></div>
            ))}
          </div>
        )}

        {step === 1 && (
          <div className="animate-in slide-in-from-right-4 duration-500">
            <h3 className="text-xl font-black text-white uppercase tracking-tight mb-2">Ulaşım Tercihin</h3>
            <p className="text-[10px] text-white/30 uppercase font-black tracking-widest mb-8">Günde ortalama kaç km araç kullanıyorsun?</p>
            <div className="space-y-8 mb-10">
              <input 
                type="range" min="0" max="200" step="5" 
                value={data.transport} 
                onChange={(e) => {
                  e.stopPropagation();
                  setData({...data, transport: parseInt(e.target.value)});
                }}
                onClick={(e) => e.stopPropagation()}
                className="w-full accent-emerald-500 bg-white/5 h-2 rounded-full appearance-none border border-white/10 cursor-pointer relative z-10"
                style={{ pointerEvents: 'auto' }}
              />
              <div className="text-center">
                <span className="text-5xl font-black text-emerald-400 tracking-tighter">{data.transport}</span>
                <span className="text-xs font-black text-white/30 ml-2 uppercase">KM/GÜN</span>
              </div>
            </div>
            <button 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setStep(2);
              }} 
              className="w-full py-4 bg-emerald-500 text-slate-950 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/10 cursor-pointer relative z-10"
              style={{ pointerEvents: 'auto' }}
            >
              Sonraki Aşama
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="animate-in slide-in-from-right-4 duration-500">
            <h3 className="text-xl font-black text-white uppercase tracking-tight mb-2">Beslenme Alışkanlığın</h3>
            <p className="text-[10px] text-white/30 uppercase font-black tracking-widest mb-8">Diyet tipini en iyi hangisi tanımlar?</p>
            <div className="grid grid-cols-1 gap-3 mb-10">
              {['Vegan', 'Vegetarian', 'Omnivore'].map(type => (
                <button 
                  key={type}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setData({...data, diet: type.toLowerCase()});
                  }}
                  className={`w-full p-5 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer relative z-10 ${data.diet === type.toLowerCase() ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400' : 'bg-white/5 border-white/5 text-white/40 hover:border-white/20'}`}
                  style={{ pointerEvents: 'auto' }}
                >
                  <span className="text-[11px] font-black uppercase tracking-widest">{type}</span>
                  {data.diet === type.toLowerCase() && <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_10px_#10b981]"></div>}
                </button>
              ))}
            </div>
            <div className="flex gap-4">
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setStep(1);
                }} 
                className="flex-1 py-4 bg-white/5 border border-white/10 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-white/10 transition-all cursor-pointer relative z-10"
                style={{ pointerEvents: 'auto' }}
              >
                Geri
              </button>
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setStep(3);
                }} 
                className="flex-2 w-[60%] py-4 bg-emerald-500 text-slate-950 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/10 cursor-pointer relative z-10"
                style={{ pointerEvents: 'auto' }}
              >
                Devam Et
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-in slide-in-from-right-4 duration-500">
            <h3 className="text-xl font-black text-white uppercase tracking-tight mb-2">Enerji Kaynağın</h3>
            <p className="text-[10px] text-white/30 uppercase font-black tracking-widest mb-8">Evinin elektrik kaynağı nedir?</p>
            <div className="grid grid-cols-2 gap-4 mb-10">
              {['Standard', 'Renewable'].map(type => (
                <button 
                  key={type}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setData({...data, energy: type.toLowerCase()});
                  }}
                  className={`p-6 rounded-2xl border flex flex-col items-center gap-3 transition-all cursor-pointer relative z-10 ${data.energy === type.toLowerCase() ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400' : 'bg-white/5 border-white/5 text-white/40 hover:border-white/20'}`}
                  style={{ pointerEvents: 'auto' }}
                >
                  <span className="text-2xl">{type === 'Renewable' ? '☀️' : '⚡'}</span>
                  <span className="text-[9px] font-black uppercase tracking-widest">{type === 'Renewable' ? 'Yenilenebilir' : 'Şebeke'}</span>
                </button>
              ))}
            </div>
            <button 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setStep(4);
              }} 
              className="w-full py-5 bg-emerald-500 text-slate-950 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/10 cursor-pointer relative z-10"
              style={{ pointerEvents: 'auto' }}
            >
              Hesaplamayı Tamamla
            </button>
          </div>
        )}

        {step === 4 && (
          <div className="animate-in zoom-in-95 duration-700 text-center">
            <div className="w-20 h-20 bg-emerald-500/10 rounded-full mx-auto mb-8 flex items-center justify-center border border-emerald-500/20">
              <span className="text-3xl">🌿</span>
            </div>
            <h3 className="text-xl font-black text-white uppercase tracking-tight mb-2">Analiz Sonucun</h3>
            <p className="text-[9px] text-white/30 uppercase font-black tracking-widest mb-10 leading-relaxed">Tahmini yıllık karbon ayak izin:</p>
            <div className="mb-10">
              <span className="text-7xl font-black text-emerald-400 tracking-tighter">{calculateResult().toFixed(2)}</span>
              <span className="text-xs font-black text-white/30 ml-2 uppercase">TON CO2e</span>
            </div>
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10 mb-8">
              <p className="text-[10px] text-white/60 font-bold uppercase tracking-widest leading-relaxed italic">
                "Bu skor, Türkiye ortalamasının %15 üzerinde. Daha yeşil bir gelecek için GreenTrack'e hemen katıl!"
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onClose();
                }} 
                className="w-full py-4 bg-emerald-500 text-slate-950 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/10 cursor-pointer relative z-10"
                style={{ pointerEvents: 'auto' }}
              >
                Platforma Katıl
              </button>
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setStep(1);
                }} 
                className="text-[9px] font-black text-white/20 hover:text-white uppercase tracking-widest transition-colors mt-2 cursor-pointer relative z-10"
                style={{ pointerEvents: 'auto' }}
              >
                Yeniden Hesapla
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CarbonCalculator;
