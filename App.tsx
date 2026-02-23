import React, { useState, useEffect } from 'react';
import { Menu, X, Play, ShoppingBag, ArrowRight, Star, Quote, Instagram, Facebook, Youtube, Mic2, Music, Ticket, Award, Globe } from 'lucide-react';
import { COLORS, CONTACT_INFO, CONTENT } from './constants';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Marquee } from './components/Marquee';
import { Section } from './components/Section';
import { ContactForm } from './components/ContactForm';
import { SplashScreen } from './components/SplashScreen';

// --- Icons Map for Dynamic Rendering ---
const Icons = {
  Globe,
  Award,
  Ticket
};

// --- Language Flags Components ---
const FlagBR = ({ active }: { active: boolean }) => (
  <svg viewBox="0 0 640 480" className={`w-6 h-6 rounded-sm shadow-sm transition-all duration-300 ${active ? 'opacity-100 scale-110 ring-2 ring-brand-gold' : 'opacity-60 hover:opacity-100 grayscale hover:grayscale-0'}`}>
    <path fill="#009b3a" d="M0 0h640v480H0z"/>
    <path fill="#fedf00" d="M320 72L69 240l251 168 251-168z"/>
    <circle cx="320" cy="240" r="84" fill="#002776"/>
    <path fill="#fff" d="M320 240l-20-80h40z" opacity=".01"/>
    <path fill="#fff" d="M190 270c50 30 150 40 260-20" stroke="#fff" strokeWidth="12"/>
  </svg>
);

const FlagUS = ({ active }: { active: boolean }) => (
  <svg viewBox="0 0 640 480" className={`w-6 h-6 rounded-sm shadow-sm transition-all duration-300 ${active ? 'opacity-100 scale-110 ring-2 ring-brand-gold' : 'opacity-60 hover:opacity-100 grayscale hover:grayscale-0'}`}>
    <path fill="#bd3d44" d="M0 0h640v480H0"/>
    <path stroke="#fff" strokeWidth="37" d="M0 55h640M0 129h640M0 203h640M0 277h640M0 351h640M0 425h640"/>
    <path fill="#192f5d" d="M0 0h284v259H0z"/>
    <path fill="#fff" d="M30 30h20v20H30zM80 30h20v20H80zM130 30h20v20H130zM180 30h20v20H180zM230 30h20v20H230zM55 70h20v20H55zM105 70h20v20H105zM155 70h20v20H155zM205 70h20v20H205zM255 70h20v20H255z"/>
  </svg>
);

// --- Placeholder Page Components for Router Simulation ---
const LegalPage: React.FC<{ title: string; content: string; onBack: () => void; backText: string }> = ({ title, content, onBack, backText }) => (
  <div className="min-h-screen pt-24 pb-12 px-6 w-full max-w-[1150px] mx-auto text-white stage-spotlight-bg">
    <button onClick={onBack} className="text-brand-gold mb-8 hover:underline flex items-center gap-2 uppercase tracking-widest text-sm font-semibold">← {backText}</button>
    <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-brand-goldLight to-brand-gold mb-10 uppercase tracking-wider">{title}</h1>
    <div className="prose prose-invert max-w-none prose-headings:text-brand-gold prose-a:text-brand-gold prose-p:leading-relaxed">
      <p>{content}</p>
    </div>
  </div>
);

const NotFoundPage: React.FC<{ onBack: () => void; ctaText: string }> = ({ onBack, ctaText }) => (
  <div className="min-h-screen flex flex-col items-center justify-center text-white px-6 text-center stage-spotlight-bg">
    <h1 className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-brand-gold to-brand-goldDark mb-4 text-shadow-glow">404</h1>
    <p className="text-2xl mb-10 font-light tracking-wide uppercase">Page Not Found</p>
    <button onClick={onBack} className="px-10 py-4 bg-brand-gold text-brand-navy font-bold rounded-sm uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_20px_rgba(222,193,127,0.4)]">{ctaText}</button>
  </div>
);

// --- Divider Component for Las Vegas look ---
const SectionDivider = () => (
  <div className="flex items-center justify-center gap-6 py-12 opacity-60">
    <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-brand-gold to-transparent"></div>
    <Star className="w-5 h-5 text-brand-gold fill-brand-gold animate-pulse" />
    <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-brand-gold to-transparent"></div>
  </div>
);

// --- GLOBAL PREMIUM BUTTON COMPONENT ---
const PremiumButton = ({ onClick, className = "", children, ...props }: any) => (
  <button 
    onClick={onClick}
    className={`px-8 py-4 bg-brand-gold text-brand-navy font-bold text-sm uppercase tracking-[0.2em] rounded-md shadow-[0_0_20px_rgba(222,193,127,0.4)] hover:bg-white hover:scale-105 transition-all duration-300 focus:ring-2 focus:ring-brand-gold focus:outline-none flex items-center justify-center gap-2 ${className}`}
    {...props}
  >
    {children || "CONTRATAR SHOW"}
  </button>
);

export default function App() {
  const [activeView, setActiveView] = useState<'home' | 'privacy' | 'terms' | 'cookies' | '404'>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [lang, setLang] = useState<'pt' | 'en'>('pt');

  // Load language from local storage on mount
  useEffect(() => {
    const savedLang = localStorage.getItem('elvis_app_lang') as 'pt' | 'en';
    if (savedLang) {
      setLang(savedLang);
    }
  }, []);

  // Update document title, html lang, and local storage when lang changes
  useEffect(() => {
    localStorage.setItem('elvis_app_lang', lang);
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en-US';
    document.title = CONTENT[lang].meta.title;
    
    // Update meta description (simple implementation)
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', CONTENT[lang].meta.description);
    }
  }, [lang]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLanguage = (newLang: 'pt' | 'en') => {
    setLang(newLang);
  };

  const scrollToSection = (id: string) => {
    setActiveView('home');
    setIsMenuOpen(false);
    setTimeout(() => {
      const el = document.getElementById(id.replace('#', ''));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const text = CONTENT[lang];

  const Logo = () => (
    <img 
      src="https://nadiribeirosalaodebeleza.com.br/wp-content/uploads/2026/02/1762958627725-removebg-preview.png" 
      alt="Elvis Tribute Logo" 
      className="h-12 md:h-16 w-auto object-contain drop-shadow-[0_0_8px_rgba(222,193,127,0.3)]"
    />
  );

  if (activeView !== 'home') {
    const legalTexts = text.footer.links;
    if (activeView === 'privacy') return <LegalPage title={legalTexts.privacy} content="Content..." onBack={() => setActiveView('home')} backText={text.legal.back} />;
    if (activeView === 'terms') return <LegalPage title={legalTexts.terms} content="Content..." onBack={() => setActiveView('home')} backText={text.legal.back} />;
    if (activeView === 'cookies') return <LegalPage title={legalTexts.cookies} content="Content..." onBack={() => setActiveView('home')} backText={text.legal.back} />;
    return <NotFoundPage onBack={() => setActiveView('home')} ctaText={text.cta} />;
  }

  return (
    <div className="min-h-screen bg-brand-navy flex flex-col font-sans overflow-x-hidden">
      {/* Splash Screen Overlay */}
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} text={text.splash} />}
      
      <FloatingWhatsApp lang={lang} />
      
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-brand-navy/95 shadow-[0_4px_30px_rgba(0,0,0,0.5)] backdrop-blur-md py-4' : 'bg-gradient-to-b from-brand-navy/90 to-transparent py-6'}`}>
        <div className="w-full max-w-[1150px] mx-auto px-6 flex justify-between items-center">
          <button onClick={() => scrollToSection('#home')} className="hover:opacity-80 transition-opacity">
            <Logo />
          </button>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            {text.menu.map((link) => (
              <button 
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="text-white hover:text-brand-gold text-xs font-bold tracking-[0.15em] transition-colors uppercase relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-brand-gold transition-all duration-300 group-hover:w-full box-shadow-glow"></span>
              </button>
            ))}
            
            {/* Language Switcher Desktop */}
            <div className="flex items-center gap-3 px-2 border-l border-brand-gold/30 ml-2">
              <button onClick={() => changeLanguage('pt')} aria-label="Mudar para Português" title="Português" className="hover:scale-110 transition-transform">
                <FlagBR active={lang === 'pt'} />
              </button>
              <button onClick={() => changeLanguage('en')} aria-label="Switch to English" title="English" className="hover:scale-110 transition-transform">
                <FlagUS active={lang === 'en'} />
              </button>
            </div>

            <PremiumButton onClick={() => scrollToSection('#contact')}>
              CONTRATAR SHOW
            </PremiumButton>
          </nav>

          {/* Mobile Toggle & Flags */}
          <div className="flex md:hidden items-center gap-5">
            <div className="flex items-center gap-3 mr-1">
              <button onClick={() => changeLanguage('pt')}>
                <FlagBR active={lang === 'pt'} />
              </button>
              <button onClick={() => changeLanguage('en')}>
                <FlagUS active={lang === 'en'} />
              </button>
            </div>
            <button className="text-brand-gold drop-shadow-[0_0_5px_rgba(222,193,127,0.5)]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-brand-navy/95 border-b border-brand-gold/20 shadow-2xl p-8 flex flex-col gap-8 items-center animate-fade-in-up backdrop-blur-xl">
            {text.menu.map((link) => (
              <button 
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="text-white hover:text-brand-gold text-xl font-bold tracking-widest transition-colors uppercase"
              >
                {link.label}
              </button>
            ))}
            <PremiumButton onClick={() => scrollToSection('#contact')} className="w-full">
              CONTRATAR SHOW
            </PremiumButton>
          </div>
        )}
      </header>

      <main className="flex-grow">
        {/* HERO SECTION */}
        <section id="home" className="relative min-h-screen flex items-center pt-32 pb-24 overflow-hidden stage-spotlight-bg grain-overlay">
          
          <div className="absolute inset-0 z-0 pointer-events-none">
             <div className="absolute inset-0 bg-brand-navy/60 z-10"></div> 
             <img 
               src="https://igormiranda.com.br/wp-content/uploads/2022/06/Elvis-Presley-Las-Vegas.jpg" 
               alt="Elvis Las Vegas Stage Background" 
               className="w-full h-full object-cover opacity-10 object-top" 
             />
          </div>

          <div className="absolute bottom-4 -left-12 md:bottom-12 md:left-[2%] w-32 md:w-56 z-20 pointer-events-none animate-float-slow motion-reduce:animate-none">
            <img 
              src="https://nyltechsite.com.br/wp-content/uploads/2026/02/pngegg.png" 
              alt="Floating Element 1" 
              className="w-full h-auto object-contain drop-shadow-[0_15px_25px_rgba(0,0,0,0.6)] blur-[1.5px] opacity-90"
            />
          </div>

          <div className="absolute top-20 -right-8 md:top-[12%] md:right-[5%] w-28 md:w-48 z-10 md:z-10 pointer-events-none animate-float-medium motion-reduce:animate-none">
            <img 
              src="https://nyltechsite.com.br/wp-content/uploads/2026/02/image-removebg-preview-1.png" 
              alt="Floating Element 2" 
              className="w-full h-auto object-contain drop-shadow-[0_15px_30px_rgba(222,193,127,0.25)] blur-[2px] opacity-85" 
            />
          </div>

          <div className="w-full max-w-[1150px] mx-auto px-6 md:px-8 relative z-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-1 relative z-30">
                
                <div className="mb-8 inline-flex items-center gap-3 border border-brand-gold/40 bg-brand-navy/60 backdrop-blur-sm px-6 py-2 rounded-full shadow-[0_0_15px_rgba(222,193,127,0.1)]">
                   <Star className="w-4 h-4 text-brand-gold fill-brand-gold" />
                   <span className="text-brand-gold text-xs font-bold tracking-widest uppercase">{text.hero.badge}</span>
                   <Star className="w-4 h-4 text-brand-gold fill-brand-gold" />
                </div>

                <h1 className="font-black text-white mb-8 drop-shadow-2xl uppercase flex flex-col justify-center lg:justify-start">
                  {/* Line 1: O TRIBUTO MAIS */}
                  <span className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl tracking-[0.2em] leading-tight mb-2 md:mb-3">
                    {text.hero.titlePre}
                  </span>

                  {/* Line 2: FIEL E RESPEITOSO */}
                  <span className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl leading-tight mb-4 md:mb-6">
                    <span className="italic font-light text-white">{text.hero.titleHighlight1}</span>
                    <span className="mx-3 text-brand-gold font-light text-2xl md:text-3xl lg:text-4xl opacity-90">{text.hero.titleConnect}</span>
                    <span className="italic font-light text-white">{text.hero.titleHighlight2}</span>
                  </span>

                  {/* Line 3: ELVIS PRESLEY */}
                  <span className="text-5xl md:text-7xl lg:text-8xl xl:text-[7rem] tracking-widest leading-none text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-brand-goldLight to-brand-goldDark text-shadow-glow pb-2">
                    ELVIS PRESLEY
                  </span>
                </h1>
                
                <div className="w-full max-w-xs h-[1px] bg-gradient-to-r from-transparent via-brand-gold/60 to-transparent lg:from-brand-gold/60 lg:to-transparent my-10"></div>

                <p className="text-gray-200 text-lg md:text-xl font-medium tracking-wide mb-12 max-w-xl leading-relaxed text-shadow-glow">
                  {text.hero.subtitle}
                </p>

                <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto mt-2 relative z-40">
                  <PremiumButton onClick={() => scrollToSection('#contact')}>
                    CONTRATAR SHOW
                  </PremiumButton>
                  
                  <PremiumButton onClick={() => scrollToSection('#contact')}>
                    CONTRATAR SHOW
                  </PremiumButton>
                </div>
              </div>

              {/* HERO GEOMETRIC COMPOSITION - RIGHT COLUMN */}
              <div className="relative h-[500px] lg:h-[600px] w-full flex items-center justify-center order-2 mt-12 lg:mt-0 perspective-1000">
                  <div className="relative w-full h-full max-w-lg">
                      {/* Card 1: 7 Titles (Top Right) */}
                      <div className="absolute top-0 right-4 w-48 h-48 bg-gradient-to-br from-brand-navy to-black border border-brand-gold/50 rounded-xl p-6 flex flex-col justify-center items-center text-center shadow-[0_0_30px_rgba(222,193,127,0.2)] animate-float-slow backdrop-blur-md z-20 group hover:border-brand-gold transition-colors duration-500">
                          <Award className="text-brand-gold w-8 h-8 mb-3 group-hover:scale-110 transition-transform" />
                          <span className="text-brand-gold font-bold text-4xl">7</span>
                          <span className="text-white text-xs uppercase tracking-widest mt-1 font-bold">International Titles</span>
                      </div>

                      {/* Card 2: BBC London (Center/Left) */}
                      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-gradient-to-bl from-brand-navyLight to-brand-navy border border-brand-gold rounded-xl p-8 flex flex-col justify-center items-center text-center shadow-[0_0_40px_rgba(222,193,127,0.3)] animate-float-medium z-30 group hover:border-brand-goldLight transition-colors duration-500">
                          <Globe className="text-brand-gold w-10 h-10 mb-4 group-hover:rotate-12 transition-transform duration-700" />
                          <div className="w-12 h-[1px] bg-brand-gold/50 mb-4"></div>
                          <span className="text-white font-black text-xl uppercase tracking-wider mb-2">BBC London</span>
                          <span className="text-brand-gold/80 text-xs uppercase tracking-widest font-semibold">Recognized</span>
                      </div>

                      {/* Card 3: Worldwide (Bottom Right) */}
                      <div className="absolute bottom-10 right-10 w-56 h-40 bg-black/80 border border-brand-gold/30 rounded-xl p-6 flex flex-col justify-center items-center text-center shadow-lg animate-float-image z-10 backdrop-blur-xl group hover:border-brand-gold transition-colors duration-500">
                          <Star className="text-brand-gold w-6 h-6 mb-2 group-hover:animate-spin transition-transform duration-1000" />
                          <span className="text-white font-bold text-sm uppercase tracking-widest">Brazil & Worldwide</span>
                      </div>

                      {/* Decorative elements behind */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-gold/10 rounded-full blur-[80px] z-0"></div>
                  </div>
              </div>

            </div>
          </div>
        </section>

        <Marquee text={text.marquee} />

        {/* PAIN SECTION (PAS) */}
        <Section className="py-24 bg-brand-navy relative overflow-hidden grain-overlay">
          <div className="absolute -left-20 top-20 w-96 h-96 bg-blue-900/20 rounded-full blur-[100px]"></div>

          <div className="w-full max-w-[1150px] mx-auto px-6 md:px-8 grid md:grid-cols-2 gap-16 items-center relative z-10">
            <div className="order-2 md:order-1 relative group animate-float-image motion-reduce:animate-none">
              <div className="absolute -inset-1 bg-gradient-to-tr from-brand-gold to-brand-navy rounded-lg blur opacity-30 group-hover:opacity-70 transition duration-1000"></div>
              <div className="w-full h-[600px] rounded-lg overflow-hidden shadow-2xl border border-brand-gold/30 relative bg-black">
                 <img src="https://picsum.photos/600/800?grayscale" alt="Emotional performance" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700 mix-blend-luminosity hover:mix-blend-normal" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[1px] w-12 bg-brand-gold"></div>
                <h2 className="text-brand-gold text-xs font-bold tracking-[0.3em] uppercase">{text.pain.badge}</h2>
              </div>
              <h3 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight uppercase tracking-tight">
                {text.pain.title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">{text.pain.titleHighlight}</span>{text.pain.titlePost}
              </h3>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed font-light">{text.pain.text1}</p>
              <p className="text-gray-300 text-lg mb-12 leading-relaxed font-light">{text.pain.text2}</p>
              <div className="border-l-2 border-brand-gold pl-8 py-4 bg-gradient-to-r from-brand-gold/10 to-transparent">
                <p className="text-brand-gold font-bold text-2xl italic font-serif leading-snug">
                  "{text.pain.highlight}"
                </p>
              </div>
            </div>
          </div>
        </Section>
        
        <SectionDivider />

        {/* SOLUTION SECTION */}
        <Section className="py-24 md:py-32 bg-gradient-to-b from-brand-navy via-black to-brand-navy relative">
          <div className="w-full max-w-[1150px] mx-auto px-6 md:px-8 text-center max-w-5xl">
            <div className="inline-block mb-8">
              <Star className="w-8 h-8 text-brand-gold fill-brand-gold mx-auto mb-4 animate-pulse" />
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 mb-8 uppercase tracking-wide leading-tight">{text.solution.title}</h2>
            </div>
            
            <p className="text-brand-goldLight text-2xl mb-8 font-light italic max-w-3xl mx-auto leading-relaxed">{text.solution.text}</p>
            <p className="text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">{text.solution.subtext}</p>
            
            <PremiumButton onClick={() => scrollToSection('#contact')}>
              CONTRATAR SHOW
            </PremiumButton>
          </div>
        </Section>

        {/* PROOF SECTION */}
        <Section className="py-24 bg-brand-navy grain-overlay">
          <div className="w-full max-w-[1150px] mx-auto px-6 md:px-8">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 uppercase tracking-widest">
                {text.proof.title} <span className="text-brand-gold">{text.proof.titleHighlight}</span>
              </h2>
              <div className="w-24 h-1 bg-brand-gold mx-auto mb-8"></div>
              <p className="text-gray-300 max-w-2xl mx-auto text-lg font-light">{text.proof.text}</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-10">
              {text.proof.stats.map((stat, idx) => {
                const IconComponent = idx === 0 ? Globe : idx === 1 ? Award : Ticket;
                return (
                  <div key={idx} className="relative bg-brand-navyLight/50 p-10 rounded-sm border border-brand-gold/20 text-center hover:border-brand-gold transition-all duration-500 group box-glow backdrop-blur-md">
                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-brand-navy border border-brand-gold rounded-full flex items-center justify-center z-10 shadow-[0_0_15px_rgba(222,193,127,0.3)]">
                      <IconComponent className="text-brand-gold w-8 h-8 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div className="mt-8">
                      <h3 className="text-5xl font-black text-white mb-4 tracking-tighter group-hover:text-brand-gold transition-colors">{stat.value}</h3>
                      <p className="text-brand-gold/80 uppercase tracking-[0.2em] text-xs font-bold">{stat.label}</p>
                    </div>
                    <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-brand-gold opacity-50"></div>
                    <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-brand-gold opacity-50"></div>
                    <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-brand-gold opacity-50"></div>
                    <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-brand-gold opacity-50"></div>
                  </div>
                );
              })}
            </div>
          </div>
        </Section>

        {/* GALLERY */}
        <Section id="gallery" className="py-24 bg-black">
          <div className="w-full max-w-[1150px] mx-auto px-6 md:px-8 mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 uppercase tracking-widest text-shadow-glow">{text.gallery.title} <span className="text-brand-gold">{text.gallery.titleHighlight}</span></h2>
            <p className="text-gray-400 text-lg font-light italic">{text.gallery.text}</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 px-4 max-w-[1150px] mx-auto">
             {[1,2,3,4,5,6,7,8].map((item) => (
               <div key={item} className="aspect-[3/4] overflow-hidden rounded-sm group relative cursor-pointer border border-white/10 hover:border-brand-gold transition-colors duration-500">
                 <img src={`https://picsum.photos/400/600?random=${item}`} alt="Show moment" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:sepia-[.5]" />
                 <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 text-center">
                   <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <p className="text-brand-gold font-bold text-xs uppercase tracking-widest mb-2">{text.gallery.cardTitle}</p>
                      <p className="text-white text-sm font-medium">{text.gallery.cardSubtitle}</p>
                   </div>
                 </div>
               </div>
             ))}
          </div>
          <div className="text-center mt-12">
            <button onClick={() => scrollToSection('#contact')} className="text-white hover:text-brand-gold uppercase tracking-widest text-xs font-bold border-b border-brand-gold pb-1 transition-colors">
              {text.gallery.cta}
            </button>
          </div>
        </Section>
        
        <SectionDivider />

        {/* VIDEO */}
        <Section id="video" className="py-24 md:py-32 bg-brand-navy relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-gold/5 rounded-full filter blur-[120px] pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          
          <div className="w-full max-w-[1150px] mx-auto px-6 md:px-8 grid md:grid-cols-2 gap-16 items-center relative z-10">
            <div className="order-2 md:order-1">
               <div className="flex items-center gap-3 mb-6">
                 <Music className="text-brand-gold w-5 h-5 animate-pulse" />
                 <span className="text-brand-gold text-xs font-bold tracking-widest uppercase">{text.video.badge}</span>
               </div>
               <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-8 leading-none uppercase tracking-wide">
                 {text.video.title} <br/><span className="text-gold-gradient">{text.video.titleHighlight}</span>
               </h2>
               <p className="text-gray-300 text-xl font-light leading-relaxed mb-12 border-l-2 border-brand-gold pl-6 py-2">
                 {text.video.text}
               </p>
               <button onClick={() => scrollToSection('#contact')} className="flex items-center gap-4 text-white hover:text-brand-gold transition-colors group text-sm font-bold uppercase tracking-widest">
                 {text.video.cta} <ArrowRight className="group-hover:translate-x-2 transition-transform text-brand-gold" />
               </button>
            </div>
            <div className="order-1 md:order-2">
               <div className="aspect-video bg-black rounded-sm shadow-[0_0_40px_rgba(0,0,0,0.6)] border border-brand-gold/40 flex items-center justify-center group cursor-pointer relative overflow-hidden box-glow">
                 <img src="https://picsum.photos/800/450?grayscale" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500" alt="Video thumb"/>
                 <div className="absolute inset-0 bg-gradient-to-tr from-brand-navy/80 to-transparent"></div>
                 <div className="relative z-10 w-24 h-24 rounded-full border-2 border-brand-gold flex items-center justify-center group-hover:scale-110 transition-transform duration-300 bg-brand-navy/50 backdrop-blur-sm">
                    <Play className="w-10 h-10 text-brand-gold fill-brand-gold ml-1" />
                 </div>
               </div>
            </div>
          </div>
        </Section>

        {/* BIO STORYTELLING */}
        <Section id="bio" className="py-24 bg-white text-brand-navy relative">
          <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-brand-navy to-transparent pointer-events-none"></div>
          
          <div className="w-full max-w-[1000px] mx-auto px-6 md:px-8 pt-12">
            <div className="text-center mb-16">
               <div className="w-16 h-16 mx-auto bg-brand-gold text-brand-navy rounded-full flex items-center justify-center mb-6 shadow-lg">
                  <Mic2 className="w-8 h-8" />
               </div>
               <h2 className="text-3xl md:text-5xl font-black text-brand-navy mb-8 uppercase tracking-wide">{text.bio.title}</h2>
               <div className="w-32 h-[2px] bg-brand-gold mx-auto"></div>
            </div>
            <div className="prose prose-lg mx-auto text-brand-navy/80 leading-loose">
              <p className="mb-8 font-light text-xl text-center md:text-justify">{text.bio.text1}</p>
              <p className="mb-8 font-light text-xl text-center md:text-justify">{text.bio.text2}</p>
              <div className="bg-brand-navy p-10 md:p-14 rounded-sm shadow-2xl relative overflow-hidden my-16 group">
                <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/3 -translate-y-1/3">
                  <Quote size={200} className="text-brand-gold" />
                </div>
                <blockquote className="relative z-10 font-serif text-2xl md:text-3xl text-brand-gold italic text-center leading-relaxed">
                  "{text.bio.highlight}"
                </blockquote>
              </div>
            </div>
          </div>
        </Section>

        <SectionDivider />

        {/* SHOP */}
        <Section id="shop" className="py-24 bg-brand-navy grain-overlay">
          <div className="w-full max-w-[1150px] mx-auto px-6 md:px-8 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 uppercase tracking-widest">{text.shop.title} <span className="text-brand-gold">{text.shop.titleHighlight}</span></h2>
            <p className="text-gray-400 mb-16 max-w-2xl mx-auto text-lg">{text.shop.text}</p>
            
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-brand-navyLight p-6 rounded-sm border border-brand-gold/20 hover:border-brand-gold transition-all duration-300 group hover:-translate-y-2">
                  <div className="aspect-square bg-white/5 rounded-sm mb-6 relative overflow-hidden border border-white/5">
                     <div className="absolute top-4 right-4 bg-brand-gold text-brand-navy text-xs font-bold px-3 py-1 uppercase tracking-widest z-10">{text.shop.itemBadge}</div>
                     <img src={`https://picsum.photos/300/300?random=${i+10}`} alt="Product" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100" />
                  </div>
                  <h3 className="font-bold text-xl text-white mb-2 uppercase tracking-wide">{text.shop.itemTitle} #{i}</h3>
                  <p className="text-brand-gold/60 text-sm mb-6 uppercase tracking-widest">{text.shop.itemSub}</p>
                  <PremiumButton onClick={() => scrollToSection('#contact')} className="w-full">
                    CONTRATAR SHOW
                  </PremiumButton>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* FINAL CTA */}
        <Section className="py-24 md:py-32 bg-brand-gold relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-gold"></div>
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/diamond-upholstery.png')]"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-brand-goldDark/50 to-brand-gold/50"></div>
          
          <div className="w-full max-w-[1150px] mx-auto px-6 md:px-8 text-center relative z-10 max-w-4xl">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-navy mb-8 leading-tight uppercase tracking-tight drop-shadow-sm">{text.finalCta.title}</h2>
            <p className="text-xl md:text-2xl font-medium text-brand-navy/80 mb-12 max-w-2xl mx-auto">{text.finalCta.text}</p>
            <div className="flex flex-col md:flex-row gap-6 justify-center">
              <PremiumButton onClick={() => scrollToSection('#contact')}>
                CONTRATAR SHOW
              </PremiumButton>
              <PremiumButton onClick={() => scrollToSection('#contact')}>
                CONTRATAR SHOW
              </PremiumButton>
            </div>
          </div>
        </Section>

        {/* CONTACT & FORM */}
        <Section id="contact" className="py-24 bg-brand-navy relative grain-overlay">
          <div className="w-full max-w-[1150px] mx-auto px-6 md:px-8 grid lg:grid-cols-2 gap-20 items-start">
            <div className="text-white pt-6">
               <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-white mb-8 uppercase tracking-wide">{text.contact.title}</h2>
               <p className="text-gray-300 mb-16 text-xl font-light leading-relaxed">{text.contact.text}</p>
               
               <div className="space-y-12">
                 <div className="flex items-start gap-6 group">
                    <div className="bg-brand-navy border border-brand-gold p-4 rounded-full text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-navy transition-colors shadow-[0_0_15px_rgba(222,193,127,0.2)]"><Star size={24} /></div>
                    <div>
                      <h4 className="font-bold text-white text-xl mb-2 uppercase tracking-wider">{text.contact.feat1Title}</h4>
                      <p className="text-gray-400">{text.contact.feat1Text}</p>
                    </div>
                 </div>
                 <div className="flex items-start gap-6 group">
                    <div className="bg-brand-navy border border-brand-gold p-4 rounded-full text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-navy transition-colors shadow-[0_0_15px_rgba(222,193,127,0.2)]"><Mic2 size={24} /></div>
                    <div>
                      <h4 className="font-bold text-white text-xl mb-2 uppercase tracking-wider">{text.contact.feat2Title}</h4>
                      <p className="text-gray-400">{text.contact.feat2Text}</p>
                    </div>
                 </div>
               </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-gold to-brand-navy rounded-2xl blur opacity-20"></div>
              <ContactForm content={text.contact.form} lang={lang} />
            </div>
          </div>
        </Section>
      </main>

      {/* FOOTER */}
      <footer className="bg-black text-white py-20 border-t border-brand-gold/20 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[600px] h-[300px] bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="w-full max-w-[1150px] mx-auto px-6 md:px-8 relative z-10">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            
            <div className="col-span-1 md:col-span-1">
              <Logo />
              <p className="text-gray-500 text-sm mt-8 leading-relaxed font-light">
                {text.footer.bio}
              </p>
            </div>

            <div>
              <h4 className="text-brand-gold font-bold uppercase tracking-[0.2em] mb-8 text-xs">{text.footer.navTitle}</h4>
              <ul className="space-y-4">
                {text.menu.map(link => (
                  <li key={link.label}>
                    <button onClick={() => scrollToSection(link.href)} className="text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-wider font-medium">
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-brand-gold font-bold uppercase tracking-[0.2em] mb-8 text-xs">{text.footer.legalTitle}</h4>
              <ul className="space-y-4">
                <li><button onClick={() => { setActiveView('privacy'); window.scrollTo(0,0); }} className="text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-wider font-medium">{text.footer.links.privacy}</button></li>
                <li><button onClick={() => { setActiveView('terms'); window.scrollTo(0,0); }} className="text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-wider font-medium">{text.footer.links.terms}</button></li>
                <li><button onClick={() => { setActiveView('cookies'); window.scrollTo(0,0); }} className="text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-wider font-medium">{text.footer.links.cookies}</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-brand-gold font-bold uppercase tracking-[0.2em] mb-8 text-xs">{text.footer.contactTitle}</h4>
               <p className="text-gray-400 text-sm mb-2">{CONTACT_INFO.address}</p>
               <p className="text-gray-400 text-sm mb-4">{CONTACT_INFO.hours}</p>
               <a href={`mailto:${CONTACT_INFO.email}`} className="text-brand-gold hover:text-white text-sm block mb-8 transition-colors">{CONTACT_INFO.email}</a>
               
               <div className="flex gap-4">
                 <a href="#" className="w-12 h-12 rounded-full border border-gray-800 flex items-center justify-center hover:border-brand-gold hover:text-brand-gold transition-all"><Instagram size={20} /></a>
                 <a href="#" className="w-12 h-12 rounded-full border border-gray-800 flex items-center justify-center hover:border-brand-gold hover:text-brand-gold transition-all"><Facebook size={20} /></a>
                 <a href="#" className="w-12 h-12 rounded-full border border-gray-800 flex items-center justify-center hover:border-brand-gold hover:text-brand-gold transition-all"><Youtube size={20} /></a>
               </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-gray-600 uppercase tracking-widest">
            <p>{text.footer.copyright}</p>
            <p>{text.footer.dev}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}