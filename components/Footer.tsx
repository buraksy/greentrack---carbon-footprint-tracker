
import React from 'react';
import { NAV_LINKS, LOGO_SVG } from '../constants';
import ShareButton from './ShareButton';

interface FooterProps {
  onOpenInfo: (key: string) => void;
  onOpenCalculator: () => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenInfo, onOpenCalculator }) => {
  const socialLinks = [
    { 
      name: 'Instagram', 
      url: 'https://instagram.com/greentrack', 
      color: 'hover:text-[#E4405F] hover:shadow-[0_0_15px_rgba(228,64,95,0.3)]',
      svg: <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    },
    { 
      name: 'Facebook', 
      url: 'https://facebook.com/greentrack', 
      color: 'hover:text-[#1877F2] hover:shadow-[0_0_15px_rgba(24,119,242,0.3)]',
      svg: <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
    },
    { 
      name: 'X', 
      url: 'https://x.com/greentrack', 
      color: 'hover:text-white hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]',
      svg: <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    },
    { 
      name: 'TikTok', 
      url: 'https://tiktok.com/@greentrack', 
      color: 'hover:text-[#00F2EA] hover:shadow-[0_0_15px_rgba(0,242,234,0.3)]',
      svg: <path d="M12.525.02c1.31 0 2.57.36 3.65 1.04-.1-.01-.2-.02-.3-.02v4.03c-1.37-.87-3-1.01-4.48-.36-1.48.65-2.48 2.07-2.6 3.68-.13 1.62.61 3.19 1.93 4.13 1.32.94 3.05 1.05 4.47.3 1.1-.58 1.83-1.65 1.94-2.88.01-.13.01-.26.01-.39V0h4.28c.04 1.76.7 3.42 1.86 4.71 1.16 1.29 2.76 2.15 4.5 2.4v4.29c-1.22 0-2.4-.31-3.45-.9-.58-.33-1.09-.77-1.51-1.28v5.82c0 1.88-.54 3.73-1.56 5.32-1.02 1.59-2.48 2.85-4.21 3.63s-3.64 1.01-5.48.67-3.52-1.35-4.83-2.66-2.31-2.99-2.66-4.83-.11-3.75.67-5.48c.78-1.73 2.04-3.19 3.63-4.21s3.44-1.56 5.32-1.56c.4 0 .8.02 1.2.07V0h.01c-.01 0-.01.01-.01.02z" />
    }
  ];

  return (
    <footer className="bg-[#021816] pt-20 pb-8 border-t border-white/5 relative z-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 mb-16">
          {/* Marka ve Sosyal Medya */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6 group cursor-pointer">
              <div className="w-11 h-11 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center transition-all group-hover:rotate-6 group-hover:border-emerald-500/30">
                <div className="w-8 h-8">{LOGO_SVG}</div>
              </div>
              <div className="flex items-baseline gap-0.5 font-black text-lg tracking-tighter">
                <span className="text-emerald-500">Green</span>
                <span className="text-sky-600">Track</span>
              </div>
            </div>
            <p className="text-white/30 text-[9px] leading-relaxed mb-6 uppercase tracking-widest font-bold">
              Yapay Zeka Destekli Sürdürülebilirlik Ekosistemi.
            </p>
            
            {/* Sosyal Medya İkonları */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a 
                  key={social.name} 
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:border-white/20 group ${social.color}`}
                  aria-label={social.name}
                >
                  <svg className="w-4 h-4 fill-current transition-colors" viewBox="0 0 24 24">
                    {social.svg}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Navigasyon Linkleri */}
          <div>
            <h4 className="text-white font-black text-[8px] uppercase tracking-[0.4em] mb-6 opacity-30">Platform</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <a 
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      const targetId = link.href.replace('#', '');
                      const element = document.getElementById(targetId) || document.querySelector(link.href);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      } else if (link.href === '#top') {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    className="text-white/40 hover:text-emerald-400 transition-colors text-[10px] font-bold uppercase tracking-widest cursor-pointer"
                    style={{ pointerEvents: 'auto' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kaynaklar */}
          <div>
            <h4 className="text-white font-black text-[8px] uppercase tracking-[0.4em] mb-6 opacity-30">Kaynaklar</h4>
            <ul className="space-y-3">
              <li><button onClick={() => onOpenInfo('blog')} className="text-white/40 hover:text-emerald-400 transition-colors text-[10px] font-bold uppercase tracking-widest">Karbon Blog</button></li>
              <li><button onClick={onOpenCalculator} className="text-white/40 hover:text-emerald-400 transition-colors text-[10px] font-bold uppercase tracking-widest text-left">Hızlı Hesaplayıcı</button></li>
              <li><button onClick={() => onOpenInfo('api')} className="text-white/40 hover:text-emerald-400 transition-colors text-[10px] font-bold uppercase tracking-widest text-left">API Doküman</button></li>
            </ul>
          </div>

          {/* Yasal */}
          <div>
            <h4 className="text-white font-black text-[8px] uppercase tracking-[0.4em] mb-6 opacity-30">Yasal</h4>
            <ul className="space-y-3">
              <li><button onClick={() => onOpenInfo('kvkk')} className="text-white/40 hover:text-emerald-400 transition-colors text-[10px] font-bold uppercase tracking-widest text-left">KVKK Aydınlatma Metni</button></li>
              <li><button onClick={() => onOpenInfo('privacy')} className="text-white/40 hover:text-emerald-400 transition-colors text-[10px] font-bold uppercase tracking-widest text-left">Gizlilik İlkeleri</button></li>
            </ul>
          </div>

          {/* İletişim */}
          <div>
            <h4 className="text-white font-black text-[8px] uppercase tracking-[0.4em] mb-6 opacity-30">İletişim</h4>
            <ul className="space-y-3">
              <li className="text-white/40 text-[10px] font-bold uppercase tracking-widest">
                E-Posta:<br/>
                <span className="text-white lowercase">hello@greentrack.io</span>
              </li>
              <li className="text-white/40 text-[10px] font-bold uppercase tracking-widest">
                Konum:<br/>
                <span className="text-white">Levent, İstanbul</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Alt Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/10 text-[8px] font-black uppercase tracking-[0.5em]">© 2024 GreenTrack • Bir Gelecek Tasarımı.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
