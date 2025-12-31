
import React, { useState } from 'react';
import { FAQ_DATA } from '../constants';

const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 relative bg-transparent">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16 reveal">
          <span className="text-[9px] font-black tracking-[0.4em] uppercase text-emerald-400 mb-4 block">Destek Merkezi</span>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-4 tracking-tighter uppercase">Sıkça Sorulan Sorular</h2>
          <p className="text-[11px] text-white/40 font-medium">Platformumuz hakkında merak ettiğiniz tüm detaylar.</p>
        </div>

        <div className="space-y-4">
          {FAQ_DATA.map((item, i) => (
            <div 
              key={i} 
              className={`glass-card rounded-2xl border-white/5 overflow-hidden transition-all duration-300 reveal`}
            >
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveIndex(activeIndex === i ? null : i);
                }}
                className="w-full px-6 py-5 flex items-center justify-between text-left group cursor-pointer relative z-10"
                style={{ pointerEvents: 'auto' }}
              >
                <span className={`text-[12px] font-bold transition-colors ${activeIndex === i ? 'text-emerald-400' : 'text-white/70 group-hover:text-white'}`}>
                  {item.question}
                </span>
                <svg 
                  className={`w-4 h-4 text-emerald-400 transition-transform duration-300 flex-shrink-0 ${activeIndex === i ? 'rotate-180' : ''}`} 
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${activeIndex === i ? 'max-h-96 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <p className="text-[11px] text-white/40 leading-relaxed font-medium border-t border-white/5 pt-4">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
