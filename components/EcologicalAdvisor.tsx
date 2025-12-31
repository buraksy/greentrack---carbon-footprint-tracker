
import React, { useState, useRef, useEffect } from 'react';
import { askAdvisor } from '../services/gemini';
import { ChatMessage } from '../types';

interface EcologicalAdvisorProps {
  isOpen?: boolean;
  onToggle?: (open: boolean) => void;
}

const EcologicalAdvisor: React.FC<EcologicalAdvisorProps> = ({ isOpen: externalIsOpen, onToggle }) => {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;
  
  const setIsOpen = (open: boolean) => {
    if (onToggle) {
      onToggle(open);
    } else {
      setInternalIsOpen(open);
    }
  };

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  const handleSend = async () => {
    if (!input.trim() || isThinking) return;

    const userMsg = input.trim();
    setInput('');
    const newMessages: ChatMessage[] = [...messages, { role: 'user', text: userMsg }];
    setMessages(newMessages);
    setIsThinking(true);

    const aiResponse = await askAdvisor(userMsg, messages);
    
    setMessages([...newMessages, { role: 'model', text: aiResponse || "Bağlantı kesildi." }]);
    setIsThinking(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[70]">
      {isOpen ? (
        <div className="w-[320px] md:w-[360px] h-[450px] bg-[#0a1a17]/95 backdrop-blur-xl rounded-[1.5rem] border border-white/10 shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          <div className="p-3 bg-emerald-500/10 border-b border-white/5 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-[9px] font-black text-white uppercase tracking-widest">Ekolojik Danışman AI</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/20 hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-hide">
            {messages.length === 0 && (
              <div className="text-center py-8">
                <p className="text-[9px] text-white/20 font-black uppercase tracking-[0.2em] mb-2">Uzman Analiz Modu Aktif</p>
                <p className="text-[10px] text-white/30 px-6 font-medium italic">Gemini 3 Pro ile sürdürülebilirlik üzerine her şeyi sorabilirsiniz.</p>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[88%] p-2.5 rounded-xl text-[10px] leading-relaxed font-medium ${msg.role === 'user' ? 'bg-emerald-500 text-slate-950 rounded-tr-none' : 'bg-white/5 text-white/70 border border-white/5 rounded-tl-none'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isThinking && (
              <div className="flex justify-start">
                <div className="bg-white/5 border border-white/5 p-2 rounded-xl rounded-tl-none flex items-center gap-2">
                  <div className="flex gap-0.5">
                    <div className="w-1 h-1 bg-emerald-400 rounded-full animate-bounce"></div>
                    <div className="w-1 h-1 bg-emerald-400 rounded-full animate-bounce delay-75"></div>
                    <div className="w-1 h-1 bg-emerald-400 rounded-full animate-bounce delay-150"></div>
                  </div>
                  <span className="text-[8px] text-white/30 font-black uppercase tracking-widest">Düşünüyor...</span>
                </div>
              </div>
            )}
          </div>

          <div className="p-3 bg-black/40 border-t border-white/5">
            <div className="relative">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Karmaşık bir soru yazın..."
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-[10px] text-white placeholder:text-white/20 focus:outline-none focus:border-emerald-500/30 transition-all pr-8"
              />
              <button 
                onClick={handleSend}
                disabled={isThinking || !input.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-emerald-400 disabled:opacity-20"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          data-advisor-button
          onClick={() => setIsOpen(true)}
          className="w-11 h-11 bg-emerald-500 text-slate-950 rounded-full shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all group border-4 border-[#01110f]"
        >
          <svg className="w-5 h-5 group-hover:rotate-6 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
        </button>
      )}
    </div>
  );
};

export default EcologicalAdvisor;
