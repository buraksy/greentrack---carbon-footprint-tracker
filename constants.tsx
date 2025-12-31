
import React from 'react';
import { Testimonial } from './types';

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Zeynep Yıldırım",
    role: "Sürdürülebilirlik Analisti",
    quote: "GreenTrack ile haftalık CO₂e özetlerini takip etmek ve küçük görevlerle ilerlemek çok kolaylaştı. Hedef koyup düzenli görünce alışkanlıklarım gerçekten değişti.",
    rating: 5,
    avatar: "🎓"
  },
  {
    id: 2,
    name: "Elif Demir",
    role: "Doğa Gönüllüsü",
    quote: "Haftalık özetlerle nerede gereksiz tüketim yaptığımı fark ettim. Küçük görevlerle düzenli ilerlemek gerçekten motive ediyor. Rozet sistemi şahane.",
    rating: 5,
    avatar: "🌿"
  },
  {
    id: 3,
    name: "Mert Kaya",
    role: "Operasyon Sorumlusu @EcoCorp",
    quote: "Ekip hedefi ve meydan okumalar sayesinde sürdürülebilirliği gündelik bir alışkanlığa çevirdik. Kurumsal rapor ekranı çok başarılı.",
    rating: 5,
    avatar: "🏢"
  }
];

export const FAQ_DATA = [
  {
    question: "GreenTrack karbon ayak izini nasıl hesaplıyor?",
    answer: "Ulaşım, beslenme ve enerji tüketim verilerinizi uluslararası sera gazı protokolü (GHG) standartlarına göre anlık olarak analiz ediyoruz."
  },
  {
    question: "Bireysel ve Kurumsal hesaplar arasındaki fark nedir?",
    answer: "Bireysel hesaplar kişisel alışkanlıklara odaklanırken, kurumsal hesaplar ekip yönetimi, CSR raporlaması ve toplu emisyon analizi sunar."
  },
  {
    question: "Verilerim güvende mi?",
    answer: "Evet, tüm verileriniz KVKK standartlarına uygun olarak şifrelenir ve asla üçüncü taraf reklam verenlerle paylaşılmaz."
  },
  {
    question: "Üyelik ücretli mi?",
    answer: "Öğrenciler ve bireysel temel kullanım için ücretsizdir. AI Analizi ve kurumsal araçlar için profesyonel planlarımız mevcuttur."
  }
];

export const NAV_LINKS = [
  { label: 'Anasayfa', href: '#top' },
  { label: 'Hakkımızda', href: '#about' },
  { label: 'Blog', href: '#blog' },
  { label: 'Yorumlar', href: '#testimonials' },
  { label: 'Planlar', href: '#pricing' },
  { label: 'SSS', href: '#faq' },
  { label: 'İletişim', href: '#contact' },
];

export const INFO_CONTENT: Record<string, { title: string, content: React.ReactNode }> = {
  'kvkk': {
    title: 'KVKK Aydınlatma Metni',
    content: (
      <div className="space-y-4 text-white/60 text-[11px] leading-relaxed">
        <p>GreenTrack olarak, kişisel verilerinizin güvenliğine önem veriyoruz. 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca, verileriniz şu amaçlarla işlenmektedir:</p>
        <ul className="list-disc pl-4 space-y-2">
          <li>Karbon ayak izi hesaplamalarının yapılması ve kişiselleştirilmiş rapor sunulması.</li>
          <li>Kullanıcı profili oluşturulması ve rozet/puan sisteminin yönetilmesi.</li>
          <li>Platform güvenliğinin sağlanması ve yasal yükümlülüklerin yerine getirilmesi.</li>
        </ul>
        <p>Verileriniz, açık rızanız olmaksızın asla üçüncü taraf reklam verenlerle paylaşılmaz.</p>
      </div>
    )
  },
  'privacy': {
    title: 'Gizlilik İlkeleri',
    content: (
      <div className="space-y-4 text-white/60 text-[11px] leading-relaxed">
        <p>Gizliliğiniz bizim için mutlak bir önceliktir. GreenTrack, "Privacy by Design" (Tasarım Yoluyla Gizlilik) prensibini benimser.</p>
        <p>Topladığımız veriler (ulaşım tercihleri, enerji kullanımı vb.) yalnızca size daha doğru sürdürülebilirlik tavsiyeleri sunmak amacıyla kullanılır. Tüm veri iletimi 256-bit SSL sertifikası ile şifrelenmektedir.</p>
      </div>
    )
  },
  'terms': {
    title: 'Kullanıcı Sözleşmesi',
    content: (
      <div className="space-y-4 text-white/60 text-[11px] leading-relaxed">
        <p>GreenTrack platformuna üye olarak aşağıdaki şartları kabul etmiş sayılırsınız:</p>
        <ul className="list-disc pl-4 space-y-2">
          <li>Sisteme girilen verilerin doğruluğu kullanıcının sorumluluğundadır.</li>
          <li>Platformun sunduğu yapay zeka tavsiyeleri bilgilendirme amaçlıdır, kesin tıbbi veya mühendislik onayı teşkil etmez.</li>
          <li>Hesap güvenliği için güçlü şifre kullanımı ve hesap bilgilerinin paylaşılmaması esastır.</li>
        </ul>
      </div>
    )
  },
  'cookies': {
    title: 'Çerez Politikası',
    content: (
      <div className="space-y-4 text-white/60 text-[11px] leading-relaxed">
        <p>Deneyiminizi iyileştirmek için sadece gerekli çerezleri kullanıyoruz:</p>
        <ul className="list-disc pl-4 space-y-2">
          <li><strong>Zorunlu Çerezler:</strong> Oturumunuzu açık tutmak için gereklidir.</li>
          <li><strong>Analitik Çerezler:</strong> Platformun hangi özelliklerinin daha çok kullanıldığını anlamamıza yardımcı olur.</li>
        </ul>
      </div>
    )
  },
  'api': {
    title: 'API Dokümantasyonu v1.0',
    content: (
      <div className="space-y-4">
        <div className="bg-black/50 p-4 rounded-xl border border-white/5 font-mono text-[10px] text-emerald-400">
          GET /api/v1/carbon-footprint<br/>
          Authorization: Bearer YOUR_TOKEN
        </div>
        <p className="text-white/60 text-[11px]">Kurumsal kullanıcılarımız, sistemlerini GreenTrack ile entegre ederek anlık veri akışı sağlayabilirler. API erişimi için Kurumsal Plan gereklidir.</p>
      </div>
    )
  },
  'blog': {
    title: 'Karbon Blog - Öne Çıkanlar',
    content: (
      <div className="grid grid-cols-1 gap-4">
        {[
          { t: 'Evde Enerji Tasarrufu için 10 Yöntem', d: 'Isıtma ve aydınlatma giderlerini %30 azaltın.' },
          { t: 'Plastiksiz Yaşam Rehberi', d: 'Mutfakta sürdürülebilir dönüşüm nasıl başlar?' },
          { t: 'Dijital Karbon Ayak İzi Nedir?', d: 'E-postalarınızın çevreye olan maliyetini keşfedin.' }
        ].map((b, i) => (
          <div key={i} className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-emerald-500/20 transition-all cursor-pointer">
            <h4 className="text-[11px] font-black text-white mb-1 uppercase tracking-tight">{b.t}</h4>
            <p className="text-[10px] text-white/40">{b.d}</p>
          </div>
        ))}
      </div>
    )
  }
};

export const LOGO_SVG = (
  <svg className="w-full h-full p-1" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M100 250C100 167.157 167.157 100 250 100C332.843 100 400 167.157 400 250" stroke="#10b981" strokeWidth="24" strokeLinecap="round" />
    <path d="M100 250C100 332.843 167.157 400 250 400C332.843 400 400 332.843 400 250" stroke="#0284c7" strokeWidth="24" strokeLinecap="round" />
    <path d="M220 280L270 230L330 250L410 160" stroke="#0284c7" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="220" cy="280" r="14" fill="#0284c7" />
    <circle cx="270" cy="230" r="14" fill="#0284c7" />
    <circle cx="330" cy="250" r="14" fill="#0284c7" />
    <path d="M380 160H410V190" stroke="#0284c7" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
