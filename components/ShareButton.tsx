import React, { useState } from 'react';

interface ShareButtonProps {
  title?: string;
  text?: string;
  url?: string;
}

const ShareButton: React.FC<ShareButtonProps> = ({ 
  title = 'GreenTrack - Karbon Ayak İzi Takibi', 
  text = 'Sürdürülebilir bir gelecek için GreenTrack ile karbon ayak izinizi takip edin!',
  url = window.location.href 
}) => {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text,
          url
        });
      } catch (err) {
        // User cancelled or error occurred
      }
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleShare}
      className="px-4 py-2 glass-card rounded-xl border border-white/10 hover:border-emerald-500/30 transition-all flex items-center gap-2 group"
      aria-label="Paylaş"
    >
      <svg className="w-4 h-4 text-white/60 group-hover:text-emerald-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
      </svg>
      <span className="text-[10px] font-black text-white/60 group-hover:text-emerald-400 uppercase tracking-widest transition-colors">
        {copied ? 'Kopyalandı!' : 'Paylaş'}
      </span>
    </button>
  );
};

export default ShareButton;

