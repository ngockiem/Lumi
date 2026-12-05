'use client';

import { useEffect, useState } from 'react';

export default function PageTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Lên đầu trang"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`btn-lumi-hover fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-primary text-on-primary shadow-lg hover:bg-primary-container flex items-center justify-center overflow-hidden transition-all duration-300 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-35"
        viewBox="0 0 48 48"
        aria-hidden="true"
      >
        <path d="M-2,40 C10,30 16,18 22,6 C20,22 14,34 4,44 Z" fill="#96D2C2" />
        <circle cx="36" cy="14" r="4" fill="#FC9174" />
        <ellipse cx="36" cy="34" rx="5" ry="2.2" transform="rotate(-25 36 34)" fill="#ACE9D8" />
      </svg>
      <svg
        className="relative z-10 w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="18 15 12 9 6 15" />
      </svg>
    </button>
  );
}
