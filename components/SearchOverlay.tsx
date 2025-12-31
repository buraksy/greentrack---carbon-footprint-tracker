
import React, { useState, useEffect, useRef } from 'react';
import { FAQ_DATA, NAV_LINKS } from '../constants';

interface SearchResult {
  title: string;
  category: string;
  href: string;
  description?: string;
}

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Indexing searchable content
  const searchableContent: SearchResult[] = [
    ...NAV_LINKS.map(link => ({
      title: link.label,
      category: 'Bölüm',
      href: link.href,
      description: 'Sayfa içi hızlı erişim bölümü.'
    })),
    ...FAQ_DATA.map(faq => ({
      title: faq.question,
      category: 'Soru/Cevap',
      href: '#faq',
      description: faq.answer.slice(0, 60) + '...'
    })),
    { title: 'Bireysel Plan', category: 'Plan', href: '#pricing', description: 'Kişisel kullanım özellikleri.' },
    { title: 'Kurumsal Plan', category: 'Plan', href: '#pricing', description: 'Şirketler için emisyon yönetimi.' },
    { title: 'Gemini AI Advisor', category: 'Araç', href: '#top', description: 'Yapay zeka destekli ekolojik danışman.' }
  ];

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const filtered = searchableContent.filter(item => 
      item.title.toLowerCase().includes(query.toLowerCase()) || 
      item.description?.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 6);
    setResults(filtered);
  }, [query]);

  const handleSelect = (href: string) => {
    onClose();
    setQuery('');
    setTimeout(() => {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4 animate-in fade-in duration-200">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose}></div>
      
      <div className="relative w-full max-w-xl glass-card rounded-3xl border-white/10 shadow-2xl overflow-hidden scale-100 animate-in zoom-in-95 duration-200">
        <div className="p-4 border-b border-white/5 flex items-center gap-3">
          <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ne aramıştınız? (Bölüm, SSS, Plan...)"
            className="w-full bg-transparent border-none text-white text-sm font-medium focus:outline-none placeholder:text-white/20"
          />
          <div className="px-2 py-1 bg-white/5 rounded text-[8px] font-black text-white/40 uppercase tracking-widest border border-white/5">
            ESC
          </div>
        </div>

        <div className="max-h-[400px] overflow-y-auto p-2 scrollbar-hide">
          {query.trim() === '' ? (
            <div className="p-8 text-center">
              <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Hızlı Aramaya Başlayın</p>
            </div>
          ) : results.length > 0 ? (
            <div className="space-y-1">
              {results.map((result, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelect(result.href)}
                  className="w-full text-left p-4 rounded-2xl hover:bg-emerald-500/10 transition-all group flex items-start justify-between border border-transparent hover:border-emerald-500/20"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[12px] font-bold text-white group-hover:text-emerald-400 transition-colors">{result.title}</span>
                      <span className="text-[8px] font-black px-1.5 py-0.5 bg-white/5 rounded border border-white/5 text-white/30 uppercase tracking-widest">
                        {result.category}
                      </span>
                    </div>
                    {result.description && (
                      <p className="text-[10px] text-white/40 font-medium leading-relaxed">{result.description}</p>
                    )}
                  </div>
                  <svg className="w-4 h-4 text-white/10 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/5">
                <svg className="w-6 h-6 text-white/10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Sonuç Bulunamadı</p>
            </div>
          )}
        </div>

        <div className="p-3 bg-black/40 border-t border-white/5 flex items-center justify-between">
          <div className="flex gap-4">
            <div className="flex items-center gap-1.5">
              <span className="px-1.5 py-0.5 bg-white/5 rounded text-[8px] font-black text-white/30 border border-white/5">↑↓</span>
              <span className="text-[8px] font-black text-white/20 uppercase tracking-widest">Seç</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="px-1.5 py-0.5 bg-white/5 rounded text-[8px] font-black text-white/30 border border-white/5">ENTER</span>
              <span className="text-[8px] font-black text-white/20 uppercase tracking-widest">Git</span>
            </div>
          </div>
          <span className="text-[8px] font-black text-emerald-500/40 uppercase tracking-widest italic">GreenTrack Command v1.0</span>
        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;
