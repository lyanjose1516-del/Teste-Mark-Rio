import React from 'react';

interface MarqueeProps {
  text: {
    text: string;
    subtext: string;
  }
}

export const Marquee: React.FC<MarqueeProps> = ({ text }) => {
  const repetitions = 10;

  return (
    <div className="w-full overflow-hidden bg-brand-teal py-3 relative z-40 border-y-4 border-brand-gold shadow-[0_0_20px_rgba(222,193,127,0.3)]">
      <div className="whitespace-nowrap animate-marquee flex items-center">
        {[...Array(repetitions)].map((_, i) => (
          <div key={i} className="flex items-center mx-8">
            <span className="text-brand-navy font-black text-lg md:text-xl tracking-[0.2em] uppercase drop-shadow-sm">
              {text.text}
            </span>
            <span className="mx-6 text-white text-2xl animate-pulse">✦</span>
            <span className="text-white font-bold text-lg md:text-xl tracking-[0.2em] uppercase">
              {text.subtext}
            </span>
            <span className="mx-6 text-white text-2xl animate-pulse">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
};