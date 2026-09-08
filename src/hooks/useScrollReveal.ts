import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const useScrollReveal = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Add a slight delay to ensure the new page DOM is fully mounted
    const timeoutId = setTimeout(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('animate-fade-up');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );

      const elements = document.querySelectorAll('.scroll-reveal');
      elements.forEach((el) => {
        // Reset classes if they were previously animated (in case of fast navigation)
        el.classList.remove('animate-fade-up');
        observer.observe(el);
      });
    }, 100);

    return () => clearTimeout(timeoutId);
  }, [pathname]);
};
