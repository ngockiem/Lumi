'use client';

import { useEffect } from 'react';

export default function ScrollRevealObserver() {
  useEffect(() => {
    let observer: IntersectionObserver | null = null;

    const enableScrollReveal = () => {
      document.documentElement.classList.add('aos-enabled');
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('aos-in');
            }
          });
        },
        { threshold: 0.12 }
      );

      document.querySelectorAll('[data-aos]').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          el.classList.add('aos-in');
        }
        observer?.observe(el);
      });
    };

    window.addEventListener('scroll', enableScrollReveal, { once: true, passive: true });
    return () => {
      window.removeEventListener('scroll', enableScrollReveal);
      observer?.disconnect();
    };
  }, []);

  return null;
}
