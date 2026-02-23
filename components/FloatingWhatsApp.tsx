import React from 'react';
import { CONTACT_INFO } from '../constants';

interface FloatingWhatsAppProps {
  lang: 'pt' | 'en';
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ lang }) => {
  const handleClick = () => {
    const text = lang === 'pt' 
      ? "Olá! Quero saber mais sobre o Tributo." 
      : "Hello! I would like to know more about the Tribute.";
      
    const message = encodeURIComponent(text);
    const url = `https://api.whatsapp.com/send?phone=${CONTACT_INFO.whatsapp}&text=${message}`;
    window.open(url, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 group flex items-center justify-center w-14 h-14 bg-[#25D366] rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
      aria-label={lang === 'pt' ? "Fale conosco no WhatsApp" : "Chat with us on WhatsApp"}
    >
      <svg 
        viewBox="0 0 24 24" 
        width="32" 
        height="32" 
        fill="#ffffff"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c1.009.55 2.186.843 3.393.843h.003c3.182 0 5.768-2.586 5.768-5.766.001-3.18-2.585-5.765-5.768-5.765zm3.763 7.846c-.161.455-.935.889-1.284.946-.316.052-.693.078-2.424-.626-2.065-.84-3.414-2.92-3.518-3.058-.104-.139-.838-1.114-.838-2.125 0-1.01.523-1.512.733-1.737.193-.207.514-.298.79-.298.087 0 .174.008.249.02.215.034.331.08.435.328.118.283.743 1.815.807 1.947.064.132.107.287.021.463-.086.177-.129.287-.255.435-.129.148-.27.331-.386.446-.129.129-.264.27-.113.529.151.261.671 1.109 1.44 1.794.992.884 1.83.1.18 2.059.207.238.028.406-.05.679-.187.273-.137.464-.225.688-.636.216-.401.193-.679.167-.935z" />
      </svg>
    </button>
  );
};