import React from 'react';
import { SectionContent, ThemeColor } from '../types';
import { DynamicIcon } from './Icons';

// Helper for theme colors
const getThemeClasses = (theme: ThemeColor) => {
  const colors = {
    blue: { bg: 'bg-blue-600', text: 'text-blue-600', bgLight: 'bg-blue-50', border: 'border-blue-200', btnHover: 'hover:bg-blue-700' },
    green: { bg: 'bg-green-600', text: 'text-green-600', bgLight: 'bg-green-50', border: 'border-green-200', btnHover: 'hover:bg-green-700' },
    indigo: { bg: 'bg-indigo-600', text: 'text-indigo-600', bgLight: 'bg-indigo-50', border: 'border-indigo-200', btnHover: 'hover:bg-indigo-700' },
    rose: { bg: 'bg-rose-600', text: 'text-rose-600', bgLight: 'bg-rose-50', border: 'border-rose-200', btnHover: 'hover:bg-rose-700' },
    amber: { bg: 'bg-amber-600', text: 'text-amber-600', bgLight: 'bg-amber-50', border: 'border-amber-200', btnHover: 'hover:bg-amber-700' },
    slate: { bg: 'bg-slate-800', text: 'text-slate-800', bgLight: 'bg-slate-100', border: 'border-slate-200', btnHover: 'hover:bg-slate-900' },
  };
  return colors[theme];
};

interface SectionProps {
  content: SectionContent;
  theme: ThemeColor;
}

export const HeroSection: React.FC<SectionProps> = ({ content, theme }) => {
  const colors = getThemeClasses(theme);
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden bg-white">
      <div className="container mx-auto px-4 relative z-10 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-6">
          {content.title}
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
          {content.subtitle}
        </p>
        {content.ctaText && (
          <button className={`${colors.bg} ${colors.btnHover} text-white font-bold py-4 px-10 rounded-full shadow-lg transition-all transform hover:-translate-y-1 hover:shadow-xl text-lg`}>
            {content.ctaText}
          </button>
        )}
      </div>
      <div className={`absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none ${colors.bgLight}`}>
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 rounded-full bg-current opacity-20 blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-72 h-72 rounded-full bg-current opacity-20 blur-3xl"></div>
      </div>
    </section>
  );
};

export const FeaturesSection: React.FC<SectionProps> = ({ content, theme }) => {
  const colors = getThemeClasses(theme);
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{content.title}</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{content.subtitle}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {content.items?.map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
              <div className={`w-12 h-12 rounded-xl ${colors.bgLight} ${colors.text} flex items-center justify-center mb-6`}>
                <DynamicIcon name={item.icon || 'zap'} className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const TestimonialsSection: React.FC<SectionProps> = ({ content, theme }) => {
  const colors = getThemeClasses(theme);
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">{content.title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.items?.map((item, idx) => (
            <div key={idx} className={`p-8 rounded-2xl ${colors.bgLight} border ${colors.border}`}>
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => <DynamicIcon key={i} name="star" className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-gray-700 italic mb-6">"{item.description}"</p>
              <div className="flex items-center">
                <div className={`w-10 h-10 rounded-full ${colors.bg} text-white flex items-center justify-center font-bold mr-3`}>
                  {item.title?.[0]}
                </div>
                <span className="font-bold text-gray-900">{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const CTASection: React.FC<SectionProps> = ({ content, theme }) => {
  const colors = getThemeClasses(theme);
  return (
    <section className="py-20 container mx-auto px-4">
      <div className={`${colors.bg} rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden shadow-2xl`}>
        <div className="relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">{content.title}</h2>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto">{content.subtitle}</p>
          <button className="bg-white text-gray-900 font-bold py-4 px-10 rounded-full shadow-lg transition-all hover:bg-gray-100 hover:scale-105">
            {content.ctaText || "Começar Agora"}
          </button>
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
            </svg>
        </div>
      </div>
    </section>
  );
};

export const FooterSection: React.FC<SectionProps> = ({ content, theme }) => {
  const colors = getThemeClasses(theme);
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
             <h3 className={`text-2xl font-bold text-white mb-2`}>{content.title}</h3>
             <p className="text-sm opacity-70">{content.subtitle}</p>
          </div>
          <div className="flex space-x-6">
            {['Início', 'Sobre', 'Serviços', 'Contato'].map((link) => (
              <a key={link} href="#" className="hover:text-white transition-colors">{link}</a>
            ))}
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm opacity-50">
          {content.copyright || `© ${new Date().getFullYear()} Todos os direitos reservados.`}
        </div>
      </div>
    </footer>
  );
};
