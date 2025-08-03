import React, { useEffect, useRef, useState, useCallback } from 'react';

interface UseScrollAnimationsOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

export const useScrollAnimations = (options: UseScrollAnimationsOptions = {}) => {
  const { threshold = 0.1, rootMargin = '0px', triggerOnce = true } = options;
  const [animatedElements, setAnimatedElements] = useState<Set<Element>>(new Set());
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            if (triggerOnce) {
              observer.unobserve(entry.target);
            }
          } else if (!triggerOnce) {
            entry.target.classList.remove('animate');
          }
        });
      },
      { threshold, rootMargin }
    );

    // Observe all elements with scroll animation classes
    const elements = document.querySelectorAll(
      '.scroll-fade-in, .scroll-slide-left, .scroll-slide-right, .scroll-scale-in'
    );
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [threshold, rootMargin, triggerOnce]);

  // Scroll progress indicator
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      
      setScrollY(scrollTop);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Parallax effect
  const applyParallax = useCallback(() => {
    const parallaxElements = document.querySelectorAll('.parallax-slow, .parallax-medium, .parallax-fast');
    
    parallaxElements.forEach((element) => {
      const speed = element.classList.contains('parallax-slow') ? 0.5 :
                   element.classList.contains('parallax-medium') ? 0.3 : 0.1;
      
      const yPos = -(scrollY * speed);
      element.style.setProperty('--parallax-y', `${yPos}px`);
    });
  }, [scrollY]);

  useEffect(() => {
    applyParallax();
  }, [applyParallax]);

  // Magnetic hover effect
  const useMagnetic = useCallback((ref: React.RefObject<HTMLElement>) => {
    useEffect(() => {
      const element = ref.current;
      if (!element) return;

      const handleMouseMove = (e: MouseEvent) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        element.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
      };

      const handleMouseLeave = () => {
        element.style.transform = 'translate(0px, 0px)';
      };

      element.addEventListener('mousemove', handleMouseMove);
      element.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        element.removeEventListener('mousemove', handleMouseMove);
        element.removeEventListener('mouseleave', handleMouseLeave);
      };
    }, [ref]);
  }, []);

  return {
    scrollY,
    scrollProgress,
    useMagnetic,
  };
};

// Text reveal animation hook
export const useTextReveal = (text: string) => {
  const [isVisible, setIsVisible] = useState(false);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (textRef.current) {
      observer.observe(textRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const renderText = () => {
    return text.split('').map((char, index) => (
      <span
        key={index}
        style={{
          transitionDelay: `${index * 0.05}s`,
        }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  return {
    textRef,
    isVisible,
    renderText,
  };
}; 