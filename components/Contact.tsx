
import React, { useState } from 'react';
import { mockApi } from '../services/mockApi';

const Contact: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatus('Gönderiliyor...');
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      message: formData.get('message') as string,
    };
    try {
      await mockApi.submitContact(data);
      setStatus('Mesajınız başarıyla iletildi!');
      (e.target as HTMLFormElement).reset();
    } catch {
      setStatus('Hata oluştu. Tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative bg-transparent">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 max-w-5xl mx-auto items-center">
          <div className="space-y-8">
            <div>
              <span className="text-[10px] font-black tracking-[0.3em] uppercase text-emerald-400 mb-4 block">Bize Ulaşın</span>
              <h2 className="text-3xl md:text-5xl font-black text-white leading-tight mb-6">Fikirlerinizi <br/> Dinlemeye Hazırız</h2>
              <p className="text-sm md:text-base text-white/50 leading-relaxed font-medium">
                Sürdürülebilirlik yolculuğunuzda size nasıl yardımcı olabileceğimizi merak ediyoruz. 
                Geri bildirimleriniz bizim için çok değerli.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center gap-5 group">
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-emerald-400 border-white/5 group-hover:bg-emerald-500/10 transition-all">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <span className="text-sm font-bold text-white/70 group-hover:text-emerald-400 transition-colors">hello@greentrack.io</span>
              </div>
            </div>
          </div>

          <div className="glass p-8 md:p-10 rounded-[2.5rem] border-white/5 shadow-2xl relative overflow-hidden group">
            {/* Dekoratif Işık */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[60px] pointer-events-none"></div>
            
            <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em] ml-1">İsim Soyisim</label>
                <input 
                  name="name" 
                  required 
                  placeholder="Caner Özcan" 
                  className="w-full px-5 py-4 dynamic-input rounded-xl focus:outline-none text-sm font-semibold" 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em] ml-1">E-Posta</label>
                <input 
                  name="email" 
                  type="email" 
                  required 
                  placeholder="caner@example.com" 
                  className="w-full px-5 py-4 dynamic-input rounded-xl focus:outline-none text-sm font-semibold" 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em] ml-1">Mesajınız</label>
                <textarea 
                  name="message" 
                  required 
                  rows={4} 
                  placeholder="Size nasıl yardımcı olabiliriz?" 
                  className="w-full px-5 py-4 dynamic-input rounded-xl focus:outline-none text-sm font-semibold resize-none"
                ></textarea>
              </div>
              
              {status && <div className="p-4 rounded-xl text-xs font-black text-center bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">{status}</div>}
              
              <button 
                disabled={loading} 
                className="w-full py-4 bg-emerald-500 text-slate-950 font-black text-sm rounded-xl hover:bg-emerald-400 shadow-xl shadow-emerald-500/10 transition-all active:scale-[0.97] disabled:opacity-50"
              >
                {loading ? 'Gönderiliyor...' : 'Gönder'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
