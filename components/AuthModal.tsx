
import React, { useState } from 'react';
import { AuthMode, AccountType, UserProfile } from '../types';
import { api } from '../services/api';

interface AuthModalProps {
  mode: AuthMode;
  onClose: () => void;
  onSuccess: (user: UserProfile) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ mode, onClose, onSuccess }) => {
  const [accountType, setAccountType] = useState<AccountType>('individual');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentMode, setCurrentMode] = useState(mode);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await api.auth(currentMode as any, { ...data, accountType });

      if (response.success && response.user) {
        if (currentMode === 'signup') {
          setCurrentMode('login');
          setError('Kayıt başarılı! Şimdi giriş yapabilirsiniz.');
        } else {
          onSuccess(response.user);
          onClose();
        }
      } else {
        setError(response.error || 'İşlem başarısız.');
      }
    } catch (err) {
      setError('Veritabanı bağlantı hatası.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative w-full max-w-[400px] bg-[#0a1a17] rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/5 p-8 animate-in zoom-in-95 duration-300">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-black text-white tracking-tight uppercase">
            {currentMode === 'signup' ? 'Yeni Hesap' : 'Giriş Yap'}
          </h2>
          <button onClick={onClose} className="text-white/20 hover:text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="flex p-1 bg-white/5 rounded-2xl mb-8 border border-white/5">
          <button onClick={() => setAccountType('individual')} className={`flex-1 py-3 text-[10px] font-black rounded-xl transition-all ${accountType === 'individual' ? 'bg-emerald-500 text-slate-900' : 'text-white/40'}`}>BİREYSEL</button>
          <button onClick={() => setAccountType('corporate')} className={`flex-1 py-3 text-[10px] font-black rounded-xl transition-all ${accountType === 'corporate' ? 'bg-emerald-500 text-slate-900' : 'text-white/40'}`}>KURUMSAL</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {currentMode === 'signup' && accountType === 'individual' && (
            <input name="name" type="text" placeholder="İsim Soyisim" required className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl text-sm focus:outline-none focus:border-emerald-500/50" />
          )}
          <input name={accountType === 'individual' ? 'username' : 'company'} placeholder={accountType === 'individual' ? 'Kullanıcı Adı' : 'Şirket Adı'} required className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl text-sm focus:outline-none focus:border-emerald-500/50" />
          <input name="password" type="password" placeholder="Şifre" required className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl text-sm focus:outline-none focus:border-emerald-500/50" />
          
          {error && <div className="text-[10px] font-bold text-center p-3 bg-white/5 text-emerald-400 rounded-xl border border-emerald-500/20">{error}</div>}
          
          <button disabled={loading} className="w-full py-5 bg-emerald-500 text-slate-950 font-black text-xs rounded-2xl hover:bg-emerald-400 transition-all uppercase tracking-widest disabled:opacity-50 shadow-xl shadow-emerald-500/10">
            {loading ? 'Bağlanıyor...' : (currentMode === 'signup' ? 'Veritabanına Kaydet' : 'Sisteme Gir')}
          </button>
        </form>

        <button onClick={() => setCurrentMode(currentMode === 'login' ? 'signup' : 'login')} className="w-full mt-8 text-[10px] font-black text-white/20 hover:text-emerald-400 transition-colors uppercase tracking-[0.2em]">
          {currentMode === 'login' ? 'Hesabınız yok mu? Kayıt olun' : 'Hesabınız var mı? Giriş yapın'}
        </button>
      </div>
    </div>
  );
};

export default AuthModal;
