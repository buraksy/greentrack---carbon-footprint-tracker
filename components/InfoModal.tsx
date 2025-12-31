
import React from 'react';
import { INFO_CONTENT } from '../constants';

interface InfoModalProps {
  infoKey: string;
  onClose: () => void;
}

const InfoModal: React.FC<InfoModalProps> = ({ infoKey, onClose }) => {
  const content = INFO_CONTENT[infoKey];

  if (!content) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative w-full max-w-[500px] bg-[#0a1a17] rounded-[3rem] border border-white/5 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="p-8 pb-4 flex justify-between items-center border-b border-white/5">
          <h2 className="text-xl font-black text-white uppercase tracking-tighter">
            {content.title}
          </h2>
          <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/20 hover:text-white hover:bg-white/10 transition-all">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <div className="p-8 max-h-[60vh] overflow-y-auto scrollbar-hide">
          {content.content}
        </div>

        <div className="p-8 pt-0">
          <button 
            onClick={onClose}
            className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-[10px] font-black text-white/60 uppercase tracking-widest transition-all"
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
};

export default InfoModal;
