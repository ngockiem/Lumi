'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { navLinks, siteInfo } from '@/data/lumiData';

function NavBotanicalDeco({ type }: { type: string }) {
  switch (type) {
    case 'khoa-hoc':
      return (
        <svg className="nav-2d-deco w-14 h-3" viewBox="0 0 56 12" fill="none" aria-hidden="true">
          <path d="M4,8 C18,3 38,3 52,8" stroke="#2F6B5E" strokeWidth="1.3" strokeLinecap="round" />
          <ellipse cx="28" cy="5" rx="5.5" ry="2.2" transform="rotate(-14 28 5)" fill="#96D2C2" />
          <circle cx="38" cy="6" r="2.2" fill="#FC9174" />
        </svg>
      );
    case 'ba-phong':
      return (
        <svg className="nav-2d-deco w-14 h-3" viewBox="0 0 56 12" fill="none" aria-hidden="true">
          <path d="M6,9 C20,4 36,10 50,5" stroke="#2F6B5E" strokeWidth="1.3" strokeLinecap="round" />
          <ellipse cx="20" cy="6" rx="5" ry="2" transform="rotate(16 20 6)" fill="#96D2C2" />
          <ellipse cx="36" cy="7" rx="5" ry="2" transform="rotate(-16 36 7)" fill="#ACE9D8" />
        </svg>
      );
    case 'giao-vien':
      return (
        <svg className="nav-2d-deco w-14 h-3" viewBox="0 0 56 12" fill="none" aria-hidden="true">
          <path d="M8,7 C22,11 34,2 48,7" stroke="#2F6B5E" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="28" cy="6" r="2.6" fill="#FC9174" />
          <ellipse cx="18" cy="8" rx="4.5" ry="1.8" transform="rotate(-18 18 8)" fill="#96D2C2" />
        </svg>
      );
    case 'cam-nhan':
      return (
        <svg className="nav-2d-deco w-14 h-3" viewBox="0 0 56 12" fill="none" aria-hidden="true">
          <path d="M6,6 Q28,12 50,6" stroke="#E07A5F" strokeWidth="1.3" strokeLinecap="round" />
          <ellipse cx="24" cy="8" rx="4.8" ry="2" transform="rotate(-12 24 8)" fill="#96D2C2" />
          <circle cx="34" cy="8.5" r="2" fill="#FC9174" />
        </svg>
      );
    default:
      return (
        <svg className="nav-2d-deco w-14 h-3" viewBox="0 0 56 12" fill="none" aria-hidden="true">
          <path d="M6,8 C18,2 38,2 50,8" stroke="#2F6B5E" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="28" cy="4.5" r="2.5" fill="#FC9174" />
          <ellipse cx="19" cy="5.5" rx="4.2" ry="1.8" transform="rotate(20 19 5.5)" fill="#96D2C2" />
          <ellipse cx="37" cy="5.5" rx="4.2" ry="1.8" transform="rotate(-20 37 5.5)" fill="#96D2C2" />
        </svg>
      );
  }
}

export default function Header() {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateActiveNav = () => {
      const scrollMarker = window.scrollY + 180;
      const sections = navLinks
        .map((link) => document.getElementById(link.id))
        .filter((el): el is HTMLElement => el !== null);

      let currentId: string | null = null;
      sections.forEach((sec) => {
        if (sec.offsetTop <= scrollMarker) {
          currentId = sec.id;
        }
      });

      if (
        sections.length > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40
      ) {
        currentId = sections[sections.length - 1].id;
      }

      setActiveSection(currentId);
    };

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();
    return () => window.removeEventListener('scroll', updateActiveNav);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-outline-variant/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 md:py-3.5 flex items-center justify-between gap-3 md:gap-4">
        <a href="#top" className="flex items-center gap-2.5 md:gap-3 group shrink-0">
          <Image
            src={siteInfo.logo.src}
            alt={siteInfo.logo.alt}
            width={siteInfo.logo.width}
            height={siteInfo.logo.height}
            priority
            className="w-10 h-10 md:w-11 md:h-11 rounded-full object-cover mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
          />
          <div className="leading-none">
            <span className="font-display italic text-xl md:text-2xl font-semibold text-primary tracking-tight block">
              {siteInfo.brandName}
            </span>
            <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-widest text-on-surface-variant">
              {siteInfo.tagline}
            </span>
          </div>
        </a>

        <nav
          className="hidden md:flex items-center gap-2 lg:gap-4 text-body-md text-on-surface-variant"
          aria-label="Điều hướng chính"
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`nav-link ${activeSection === link.id ? 'nav-active' : ''}`}
            >
              <span>{link.label}</span>
              <NavBotanicalDeco type={link.decoType} />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#dat-lich"
            className="hidden md:inline-flex btn-lumi-hover relative overflow-hidden px-5 py-2.5 rounded-full bg-primary text-on-primary text-body-md font-medium hover:bg-primary-container transition-colors whitespace-nowrap shadow-sm items-center justify-center"
          >
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none opacity-35"
              viewBox="0 0 180 48"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <path d="M-6,42 C16,28 30,10 52,4 C40,22 24,36 4,48 Z" fill="#96D2C2" />
              <ellipse cx="20" cy="16" rx="8" ry="3.5" transform="rotate(-28 20 16)" fill="#ACE9D8" />
              <circle cx="38" cy="10" r="4" fill="#FC9174" />
              <path d="M138,46 C152,30 166,14 186,8 L186,24 C168,32 156,42 146,50 Z" fill="#96D2C2" />
              <circle cx="154" cy="14" r="4.5" fill="#FC9174" />
            </svg>
            <span className="relative z-10">Tập thử 1 buổi</span>
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden btn-lumi-hover w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant/50 text-primary flex items-center justify-center shadow-sm"
          >
            {mobileMenuOpen ? (
              <svg
                className="w-5 h-5 transition-transform duration-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </svg>
            ) : (
              <svg
                className="w-5 h-5 transition-transform duration-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Smooth Animated Mobile Navigation Drawer */}
      <nav
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out bg-surface/95 ${
          mobileMenuOpen
            ? 'max-h-72 opacity-100 translate-y-0 pointer-events-auto'
            : 'max-h-0 opacity-0 -translate-y-2 pointer-events-none'
        }`}
        aria-label="Điều hướng di động"
      >
        <div className="px-4 pb-4 pt-2 border-t border-outline-variant/30 grid grid-cols-2 gap-2 text-sm text-on-surface-variant">
          {navLinks.slice(0, 4).map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-2xl bg-surface-container-lowest/80 hover:text-primary font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#dat-lich"
            onClick={() => setMobileMenuOpen(false)}
            className="col-span-2 px-3.5 py-2.5 rounded-2xl bg-secondary-container/25 text-primary font-medium text-center transition-colors"
          >
            Ghé Lumi · Đăng ký tập thử
          </a>
        </div>
      </nav>
    </header>
  );
}
