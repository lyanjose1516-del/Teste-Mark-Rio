import React from 'react';
import { GeneratedSiteData, Section } from '../types';
import { HeroSection, FeaturesSection, TestimonialsSection, CTASection, FooterSection } from './Sections';

interface SiteRendererProps {
  data: GeneratedSiteData;
}

export const SiteRenderer: React.FC<SiteRendererProps> = ({ data }) => {
  const renderSection = (section: Section, index: number) => {
    const props = { content: section.content, theme: data.theme, key: index };

    switch (section.type) {
      case 'hero':
        return <HeroSection {...props} />;
      case 'features':
        return <FeaturesSection {...props} />;
      case 'testimonials':
        return <TestimonialsSection {...props} />;
      case 'cta':
        return <CTASection {...props} />;
      case 'footer':
        return <FooterSection {...props} />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full min-h-screen bg-white">
      {/* Mini Header for the Preview */}
      <div className="bg-white border-b sticky top-0 z-50 px-6 py-4 flex items-center justify-between shadow-sm">
        <span className="font-bold text-lg tracking-tight text-gray-900">{data.siteName}</span>
        <button className={`text-sm px-4 py-2 rounded-lg font-medium bg-${data.theme}-100 text-${data.theme}-700`}>
          Menu
        </button>
      </div>
      
      {data.sections.map((section, index) => renderSection(section, index))}
    </div>
  );
};
