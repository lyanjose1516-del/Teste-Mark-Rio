import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
  text: {
    button: string;
    hint: string;
  };
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete, text }) => {
  const [isExiting, setIsExiting] = useState(false);
  const [contentFadeOut, setContentFadeOut] = useState(false);

  useEffect(() => {
    // Lock body scroll while splash is active
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleStart = () => {
    // 1. First fade out the button and logo
    setContentFadeOut(true);
    setIsExiting(true);

    // 2. Wait for animation to finish before unmounting (1.5s duration + buffer)
    setTimeout(() => {
      onComplete();
    }, 1600);
  };

  const velvetTexture = {
    background: `
      linear-gradient(90deg, 
        rgba(0,0,0,0.4) 0%, 
        rgba(255,255,255,0.1) 15%, 
        rgba(0,0,0,0.4) 30%, 
        rgba(255,255,255,0.05) 45%, 
        rgba(0,0,0,0.4) 60%, 
        rgba(255,255,255,0.1) 75%, 
        rgba(0,0,0,0.5) 100%
      ),
      #4a0404
    `,
    boxShadow: 'inset 0 0 80px rgba(0,0,0,0.8)'
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden">
      
      <div className={`absolute inset-0 z-0 bg-brand-navy transition-opacity duration-1000 ${isExiting ? 'opacity-0' : 'opacity-100'}`}>
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] bg-brand-gold/20 blur-[100px] rounded-full opacity-60"></div>
      </div>

      <div 
        className={`fixed top-0 left-0 w-1/2 h-full z-20 origin-left transition-transform duration-[1500ms] motion-reduce:transition-opacity motion-reduce:duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
          isExiting ? '-translate-x-full motion-reduce:translate-x-0 motion-reduce:opacity-0' : 'translate-x-0'
        }`}
        style={velvetTexture}
      >
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-black/80 to-transparent"></div>
      </div>

      <div 
        className={`fixed top-0 right-0 w-1/2 h-full z-20 origin-right transition-transform duration-[1500ms] motion-reduce:transition-opacity motion-reduce:duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
          isExiting ? 'translate-x-full motion-reduce:translate-x-0 motion-reduce:opacity-0' : 'translate-x-0'
        }`}
        style={velvetTexture}
      >
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute top-0 left-0 w-8 h-full bg-gradient-to-r from-black/80 to-transparent"></div>
      </div>

      <div className={`relative z-30 flex flex-col items-center justify-center transition-all duration-700 ease-out ${contentFadeOut ? 'opacity-0 scale-95 translate-y-4' : 'opacity-100 scale-100'}`}>
        
        <div className="relative mb-12 group cursor-default">
            <div className="absolute inset-0 bg-brand-gold/20 blur-[60px] rounded-full animate-pulse-glow"></div>
            
            <img 
              src="https://nadiribeirosalaodebeleza.com.br/wp-content/uploads/2026/02/1762958627725-removebg-preview.png" 
              alt="Elvis Tribute Icon" 
              className="w-40 md:w-56 h-auto object-contain relative z-10 drop-shadow-[0_30px_50px_rgba(0,0,0,0.8)] transform group-hover:scale-150 transition-transform duration-500"
            />
        </div>

        <button 
          onClick={handleStart}
          className="relative px-12 py-5 bg-gradient-to-r from-brand-goldDark via-brand-gold to-brand-goldDark text-brand-navy font-black text-sm md:text-base uppercase tracking-[0.2em] rounded-sm shadow-[0_0_40px_rgba(222,193,127,0.3)] hover:shadow-[0_0_60px_rgba(222,193,127,0.6)] hover:scale-105 hover:text-white transition-all duration-300 group flex items-center gap-4 overflow-hidden border border-brand-gold/50"
        >
          <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"></div>
          
          <Star className="w-4 h-4 fill-brand-navy group-hover:fill-white transition-colors duration-300" />
          <span className="relative z-10">{text.button}</span>
          <Star className="w-4 h-4 fill-brand-navy group-hover:fill-white transition-colors duration-300" />
        </button>

        <p className="mt-8 text-brand-gold/60 text-[10px] md:text-xs uppercase tracking-[0.3em] font-medium animate-pulse select-none drop-shadow-lg">
          {text.hint}
        </p>
      </div>
    </div>
  );
};