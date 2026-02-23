import React, { useEffect, useRef, useState } from 'react';

interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  animation?: 'fade-in-up' | 'fade-left' | 'fade-right';
}

export const Section: React.FC<SectionProps> = ({ id, className = '', children, animation = 'fade-in-up' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 } // Trigger when 10% is visible
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const getAnimationClass = () => {
    switch (animation) {
      case 'fade-left': return 'reveal-left';
      case 'fade-right': return 'reveal-right';
      default: return 'reveal-on-scroll';
    }
  };

  return (
    <section id={id} className={`w-full ${className}`}>
      <div ref={ref} className={`${getAnimationClass()} ${isVisible ? 'is-visible' : ''}`}>
        {children}
      </div>
    </section>
  );
};